import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const media = gsap.matchMedia();

media.add(
	{
		reduceMotion: "(prefers-reduced-motion: reduce)",
		isWide: "(min-width: 760px)",
		isNarrow: "(max-width: 759px)",
	},
	(context) => {
		const { reduceMotion, isWide } = context.conditions ?? {};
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

		gsap.utils.toArray(".reveal").forEach((element) => {
			gsap.fromTo(
				element,
				{ autoAlpha: 0, y: 24 },
				{
					autoAlpha: 1,
					y: 0,
					duration: isWide ? 0.7 : 0.45,
					ease: "power2.out",
					scrollTrigger: {
						trigger: element,
						start: "top 88%",
						toggleActions: "play none none reverse",
					},
				},
			);
		});

		const progressBar = document.querySelector(".scroll-progress");
		if (progressBar) {
			gsap.fromTo(
				progressBar,
				{ scaleX: 0 },
				{
					scaleX: 1,
					ease: "none",
					scrollTrigger: {
						trigger: document.documentElement,
						start: "top top",
						end: "max",
						scrub: true,
					},
				},
			);
		}
	},
);
