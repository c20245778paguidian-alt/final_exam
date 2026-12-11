import { gsap } from "gsap";

const media = gsap.matchMedia();

media.add(
	{
		reduceMotion: "(prefers-reduced-motion: reduce)",
	},
	(context) => {
		const { reduceMotion } = context.conditions ?? {};
		if (reduceMotion) return;

		if (document.querySelector(".home-banner")) {
			gsap.timeline({ defaults: { ease: "power2.out" }, delay: 0.12 })
				.from(".home-banner .eyebrow", { autoAlpha: 0, y: 16, duration: 0.45 })
				.from(".home-banner h1", { autoAlpha: 0, y: 28, duration: 0.65 }, "-=0.2")
				.from(".home-banner p:not(.eyebrow)", { autoAlpha: 0, y: 18, duration: 0.5 }, "-=0.3")
				.from(".home-banner .primary-button", { autoAlpha: 0, y: 12, duration: 0.4 }, "-=0.25");
		} else {
			gsap.from(".page-banner-content", {
				autoAlpha: 0,
				y: 24,
				duration: 0.65,
				ease: "power2.out",
			});
		}
	},
);
