# Mugheer Islam Khattak — Engineering Portfolio

A personal engineering portfolio built with **React, TypeScript, Vite, and Tailwind CSS**.

## Professional positioning

**Software Engineer | Full-Stack, Data-Intensive & Platform Systems**

The portfolio presents full-stack application development, Python backend services, relational databases, data-intensive workflows, data platforms, mobile application development, system integration, testing, and containerized delivery. It distinguishes implemented project experience from longer-term technical direction.

## Featured engineering work

- **Customer360** — full-stack customer management application with FastAPI, React, TypeScript, PostgreSQL, authentication, authorization, migrations, tests, and Docker.
- **Doc Service** — authenticated document processing application with asynchronous Gemini API integration.
- **News Broadcast Updates** — three-member Final Year Project: community mobile news application with administrator moderation and AI-assisted video-to-text summarization.
- **TeamFlow** — multi-tenant API with organization-scoped authorization and cross-tenant security tests.
- **LinkVault** — URL shortening API with Redis caching, rate limiting, and PostgreSQL persistence.

Additional data-intensive work includes EnviroTrack, SaaS Funnel & Revenue Analytics, Healthcare Analytics Platform, and Stock Market Analytics Pipeline.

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
└── index.css          Design tokens and base styles
```

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

## Build and checks

```bash
npm run build
npm run typecheck
npm run lint
npm run format:check
```

The production build generates `public/Mugheer_Islam_Khattak_Master_CV.pdf` before Vite copies public assets into `dist/`.

## Updating portfolio content

| File | Purpose |
| --- | --- |
| `src/content/profile.ts` | Professional title, contact links, hero copy, and About text |
| `src/content/projects.ts` | Featured and supporting project descriptions, technology, and links |
| `src/content/skills.ts` | Engineering experience categories |
| `src/content/timeline.ts` | Career direction and areas under development |
| `scripts/generate-cv.mjs` | CV content and PDF layout |

## Deployment

- Build command: `npm run build`
- Output directory: `dist`
- Canonical URL: https://mugheer-site.vercel.app/

Project descriptions are intended to reflect work implemented in the linked repositories; technologies being explored are described as development direction rather than completed production experience.
