# Mugheer Islam Khattak — Engineering Portfolio

A static personal engineering portfolio built with **React, TypeScript, Vite, and Tailwind CSS**. The site has no backend, database, authentication, or CMS; profile and project content is maintained in source files.

## Professional positioning

**Software Engineer | Data Platforms • Backend Systems • AI Integration**

The portfolio presents project experience across Python backend services, data-intensive applications, relational databases, data pipelines, AI-enabled workflows, analytics engineering, testing, and containerized delivery. It distinguishes implemented project experience from longer-term technical direction.

## Project structure

```
src/
├── components/        Reusable UI components
├── sections/          Hero, About, Work, Engineering, Resume, Contact
├── content/
│   ├── profile.ts     Identity, hero copy, contact links, About
│   ├── projects.ts    Featured and supporting project cards
│   ├── skills.ts      Engineering experience categories
│   ├── philosophy.ts  Engineering principles
│   └── timeline.ts    Career direction and engineering areas
├── App.tsx            Page composition
├── main.tsx           Application entry point
└── index.css          Design tokens and base styles
scripts/
└── generate-cv.mjs    Builds the two-page PDF CV using Node.js built-ins
public/
├── favicon.svg
├── og-cover.svg
├── robots.txt
└── sitemap.xml
```

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build and checks

```bash
npm run build
npm run typecheck
npm run lint
npm run format:check
```

The production build generates `public/Mugheer_Islam_Khattak_Master_CV.pdf` before Vite copies the public assets into `dist/`. The generated PDF is intentionally not committed as a binary; the source CV content and generator are version-controlled in `scripts/generate-cv.mjs`.

## Updating portfolio content

| File | Purpose |
| --- | --- |
| `src/content/profile.ts` | Professional title, contact links, hero copy, and About text |
| `src/content/projects.ts` | Featured and supporting project descriptions, technology, and links |
| `src/content/skills.ts` | Engineering experience categories |
| `src/content/timeline.ts` | Career direction and areas under development |
| `scripts/generate-cv.mjs` | CV content and PDF layout |

Update the CV generator whenever a material CV change is made, then run `npm run build` to regenerate the PDF.

## Deployment

The site is a static Vite application and can be deployed to Vercel or another static host.

- Build command: `npm run build`
- Output directory: `dist`

The canonical site URL and sitemap currently use `https://mugheer-site.vercel.app/`. Update both if the production domain changes.

## Scope

This repository is the personal portfolio website, not a backend product. It intentionally does not add a database, authentication, CMS, contact API, Kubernetes, or microservices. Project descriptions are intended to reflect work implemented in the linked repositories; technologies being explored are described as development direction rather than completed production experience.
