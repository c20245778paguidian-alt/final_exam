import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { test } from "node:test";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const vercelOutputPath = fileURLToPath(new URL("../.vercel/output/", import.meta.url));
const distPath = join(vercelOutputPath, "static");
const routeFiles = {
	"/": "index.html",
	"/landmarks": "landmarks/index.html",
	"/festivals": "festivals/index.html",
	"/visit": "visit/index.html",
	"/thanks": "thanks/index.html",
	"/error": "error/index.html",
};

const pages = Object.fromEntries(
	await Promise.all(
		Object.entries(routeFiles).map(async ([route, file]) => [
			route,
			await readFile(join(distPath, file), "utf8"),
		]),
	),
);

const countMatches = (text, pattern) => [...text.matchAll(pattern)].length;

const relativeLuminance = (hex) => {
	const [red, green, blue] = hex.match(/.{2}/g).map((channel) => {
		const value = Number.parseInt(channel, 16) / 255;
		return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
	});

	return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const contrastRatio = (foreground, background) => {
	const [lighter, darker] = [relativeLuminance(foreground), relativeLuminance(background)]
		.sort((left, right) => right - left);
	return (lighter + 0.05) / (darker + 0.05);
};

test("builds all four routes with shared navigation", () => {
	for (const [route, html] of Object.entries(pages)) {
		assert.match(html, /class="site-header"/, `${route} has the shared header`);
		assert.match(html, /class="site-footer"/, `${route} has the shared footer`);
		assert.match(html, /theme-toggle/, `${route} includes the persistent theme control`);
		assert.match(html, /class="scroll-progress/, `${route} has the scroll progress bar`);
	}
});

test("home page previews three landmarks and three festivals", () => {
	assert.equal(countMatches(pages["/"], /class="landmark-card reveal"/g), 3);
	assert.equal(countMatches(pages["/"], /class="festival-card reveal"/g), 3);
	assert.match(pages["/"], /Destination overview/);
	assert.match(pages["/"], /Dapitan City/);
	assert.match(pages["/"], /Kinabayo/);
});

test("landmark and festival catalogs meet the required minimums", async () => {
	assert.ok(countMatches(pages["/landmarks"], /class="landmark-card reveal"/g) >= 6);
	assert.ok(countMatches(pages["/festivals"], /class="festival-card reveal"/g) >= 4);
	assert.match(pages["/landmarks"], /Casa Redonda/);
	assert.doesNotMatch(pages["/landmarks"], /Casa Cuadrada|Mi Retiro Rock|Rizal's Dam/);
	assert.match(pages["/landmarks"], /src="\/images\/punta-del-desembarco\.png"/);
	const puntaImage = await readFile(join(distPath, "images", "punta-del-desembarco.png"));
	assert.ok(puntaImage.length > 0, "the Punta del Desembarco photo is copied to the build");
	assert.match(pages["/festivals"], /Kinabayo Festival/);
	assert.match(pages["/festivals"], /Visitor etiquette/);
});

test("visitor guide includes practical details and an inquiry form", () => {
	assert.equal(countMatches(pages["/visit"], /class="info-card"/g), 3);
	assert.match(pages["/visit"], /id="tourism-inquiry" action="\/contact" method="POST"/);
	assert.match(pages["/visit"], /class="honeypot"[^>]*aria-hidden="true"/);
	assert.match(pages["/visit"], /name="website"/);
	assert.match(pages["/visit"], /configured City Tourism Desk/);
});

test("Vercel output routes contact submissions to the server function", async () => {
	const vercelConfig = JSON.parse(await readFile(join(vercelOutputPath, "config.json"), "utf8"));
	assert.ok(vercelConfig.routes.some((route) => route.src === "^/contact/?$" && route.dest === "_render"));
	const serverChunksPath = join(vercelOutputPath, "functions", "_render.func", "dist", "server", "chunks");
	const contactChunkName = (await readdir(serverChunksPath)).find((file) => /^contact_.*\.mjs$/.test(file));
	assert.ok(contactChunkName, "Vercel bundles the contact endpoint into the server function");
	const contactChunk = await readFile(join(serverChunksPath, contactChunkName), "utf8");
	assert.match(contactChunk, /Dapitan tourism inquiry/);
	assert.match(contactChunk, /Missing RESEND_API_KEY or CONTACT_TO_EMAIL/);
});

test("compiled CSS includes theme tokens and reduced-motion support", async () => {
	const assetPath = join(distPath, "_astro");
	const cssFiles = (await readdir(assetPath)).filter((file) => file.endsWith(".css"));
	assert.ok(cssFiles.length > 0, "Tailwind produces a CSS asset");
	const css = (await Promise.all(cssFiles.map((file) => readFile(join(assetPath, file), "utf8")))).join("\n");
	const colorVariants = (token) => [...css.matchAll(new RegExp(`--color-${token}:#([\\da-f]{6})`, "gi"))]
		.map((match) => match[1]);
	assert.match(css, /--color-parchment/);
	assert.match(css, /\.dark/);
	assert.match(css, /prefers-reduced-motion\s*:\s*reduce/);
	assert.match(css, /\.scroll-progress/);
	for (const token of ["ink", "parchment", "surface", "muted", "heritage-green", "deep-green", "gold"]) {
		assert.equal(colorVariants(token).length, 2, `light and dark ${token} theme colors are present`);
	}
	const ink = colorVariants("ink");
	const parchment = colorVariants("parchment");
	const surfaces = colorVariants("surface");
	const muted = colorVariants("muted");
	const heritage = colorVariants("heritage-green");
	const deepGreen = colorVariants("deep-green");
	const gold = colorVariants("gold");
	for (let theme = 0; theme < 2; theme += 1) {
		assert.ok(contrastRatio(ink[theme], parchment[theme]) >= 4.5, `ink on parchment passes AA in theme ${theme}`);
		assert.ok(contrastRatio(muted[theme], surfaces[theme]) >= 4.5, `muted text on surfaces passes AA in theme ${theme}`);
		assert.ok(contrastRatio(heritage[theme], parchment[theme]) >= 4.5, `heritage accents on page backgrounds pass AA in theme ${theme}`);
		assert.ok(contrastRatio(deepGreen[theme], gold[theme]) >= 4.5, `button and tag text on gold pass AA in theme ${theme}`);
	}
});

test("GSAP animation bundle includes ScrollTrigger and reduced-motion guards", async () => {
	const assetPath = join(distPath, "_astro");
	const scriptFiles = (await readdir(assetPath)).filter((file) => file.endsWith(".js"));
	assert.ok(scriptFiles.length > 0, "Astro produces a JavaScript asset");
	const scripts = (await Promise.all(scriptFiles.map((file) => readFile(join(assetPath, file), "utf8")))).join("\n");
	assert.match(scripts, /ScrollTrigger|scrollTrigger/);
	assert.match(scripts, /prefers-reduced-motion/);
	assert.match(scripts, /matchMedia/);
});
