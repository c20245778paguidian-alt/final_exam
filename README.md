# Dapitan City: Rizal Exile Shrine & Kinabayo Heritage Guide

A responsive guide to José Rizal's years in exile, the Talisay shrine and Dapitan's historic center, Kinabayo heritage, and practical visitor information for Dapitan City, Zamboanga del Norte.

## Requirements

- Node.js 22.23.4 or newer
- npm

## Getting started

```sh
npm install
cp .env.example .env
npm run dev
```

The local development site is available at `http://localhost:4321/`.

Set `PUBLIC_TOURISM_EMAIL` in `.env` to the inbox that should receive tourism inquiries. The contact form opens a prefilled draft in the visitor's email app; the visitor must review and send it. The site does not store submissions. For production, configure the same variable in the deployment environment and rebuild.

## Pages

- `/` — destination overview and featured shrine landmarks and cultural events
- `/landmarks` — six sites connected with Rizal's exile and Dapitan's heritage
- `/festivals` — Kinabayo, annual commemorations, and visitor etiquette
- `/visit` — getting-there guidance, typical office hours, best travel months, and the inquiry form

Travel routes, shrine hours, event programs, and visitor access can change. Confirm current details with Dapitan City or local event organizers before travelling.

## Project structure

```text
src/
  phase1/
    index.astro         Homepage source
  phase2/
    components/         Shared header, footer, sections, cards, and inquiry form
    data/               Typed landmark, festival, and visitor information
    layouts/            Shared document shell
    pages/              Landmarks, festivals, and visitor guide source
    scripts/            GSAP and ScrollTrigger animations
    styles/             Tailwind v4 theme, global styles, and dark-mode tokens
  pages/                Astro route entry files that preserve the public URLs
tests/          Static route and built-asset smoke tests
```

Tailwind CSS v4 is integrated through `@tailwindcss/vite`. Shared design tokens are defined with `@theme` in `src/phase2/styles/global.css`. The header theme button switches between the parchment and ink themes and saves the choice in `localStorage` under `dapitan-heritage-theme`; when no preference has been saved, the system color preference is used.

GSAP animates the homepage introduction, inner-page banners, and `.reveal` elements. ScrollTrigger drives the top progress bar. The animations are scoped through `gsap.matchMedia()` and respect `prefers-reduced-motion`.

## Build and test

```sh
npm run build
npm test
npm run preview
```

## Deployment

The project produces a static site in `dist/` and can be deployed to Vercel with the Astro framework preset and `npm run build` as the build command. The live site is [final-exam-cyan.vercel.app](https://final-exam-cyan.vercel.app/), and the GitHub repository is [c20245778paguidian-alt/final_exam](https://github.com/c20245778paguidian-alt/final_exam).
