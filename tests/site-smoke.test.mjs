import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { test } from "node:test";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const distPath = fileURLToPath(new URL("../dist/", import.meta.url));
const routeFiles = {
	"/": "index.html",
	"/landmarks": "landmarks/index.html",
	"/festivals": "festivals/index.html",
	"/visit": "visit/index.html",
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

test("builds all four routes with shared navigation", () => {
	for (const [route, html] of Object.entries(pages)) {
		assert.match(html, /class="site-header"/, `${route} has the shared header`);
		assert.match(html, /class="site-footer"/, `${route} has the shared footer`);
		assert.match(html, /theme-toggle/, `${route} includes the persistent theme control`);
		assert.doesNotMatch(html, /class="scroll-progress/, `${route} has no scroll progress bar`);
	}
});

test("home page previews three landmarks and three festivals", () => {
	assert.equal(countMatches(pages["/"], /class="landmark-card"/g), 3);
	assert.equal(countMatches(pages["/"], /class="festival-card"/g), 3);
	assert.match(pages["/"], /Destination overview/);
	assert.match(pages["/"], /Dapitan City/);
	assert.match(pages["/"], /Kinabayo/);
});

test("landmark and festival catalogs meet the required minimums", async () => {
	assert.ok(countMatches(pages["/landmarks"], /class="landmark-card"/g) >= 6);
	assert.ok(countMatches(pages["/festivals"], /class="festival-card"/g) >= 4);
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
	assert.match(pages["/visit"], /id="tourism-inquiry"/);
	assert.match(pages["/visit"], /does not send or store submissions/);
});

test("compiled CSS includes theme tokens and reduced-motion support", async () => {
	const assetPath = join(distPath, "_astro");
	const cssFiles = (await readdir(assetPath)).filter((file) => file.endsWith(".css"));
	assert.ok(cssFiles.length > 0, "Tailwind produces a CSS asset");
	const css = (await Promise.all(cssFiles.map((file) => readFile(join(assetPath, file), "utf8")))).join("\n");
	assert.match(css, /--color-parchment/);
	assert.match(css, /\.dark/);
	assert.match(css, /prefers-reduced-motion\s*:\s*reduce/);
	assert.doesNotMatch(css, /\.scroll-progress/);
});
