# Syed Najeeb Ahmed — Executive Portfolio

A premium, executive-grade portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS,
Framer Motion, Radix UI primitives, and next-themes. All content is sourced strictly from the
provided Master Career Content Document — no achievements, metrics, or roles were invented.

## Stack

- **Next.js 14** (App Router, static-export compatible)
- **TypeScript** — fully typed components and data model
- **Tailwind CSS** — design tokens driven by CSS variables (light + dark themes)
- **Framer Motion** — scroll reveals, count-up KPIs, accordion/tab transitions
- **Radix UI** — accessible Accordion (Career Journey) and Tabs (Skills)
- **lucide-react** — icon set
- **next-themes** — light/dark theme toggle with system preference support

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Project structure

```
app/                 Route, layout, metadata, robots.ts, sitemap.ts, globals.css
components/          One component per section (Hero, LeadershipDashboard, CareerJourney, ...)
lib/data.ts          Single source of truth for all content — edit this file to update copy
lib/use-count-up.ts  Count-up animation hook used by the Leadership Dashboard
public/resume/       Downloadable ATS-friendly resume PDF (see scripts/gen_resume.py to regenerate)
```

## Design system

- **Primary** — Deep Walmart-inspired navy blue (`hsl(215 89% 14%)`)
- **Secondary** — Soft enterprise blue (`hsl(218 52% 54%)`)
- **Accent** — Professional gold (`hsl(46 68% 47%)`)
- **Success / Warning** — subtle green / amber, used sparingly for outcomes and compliance notes
- **Typography** — a display stack for headings, a body stack for copy, and a monospace stack
  reserved for KPI figures and metadata (dates, tags) to reinforce the "operations dashboard" feel
- **Dark mode** — deep slate background, toggled via the header control, respects system preference
- **Motion** — scroll-triggered fades/slides, spring-based count-up metrics, smooth accordion/tab
  transitions; `prefers-reduced-motion` is respected globally in `globals.css`

## Editing content

All copy, roles, metrics, case studies, and skills live in `lib/data.ts`. Update that file and the
whole site (plus the resume generator) can be kept in sync from one place.

## Regenerating the resume PDF

```bash
pip install reportlab
python3 scripts/gen_resume.py
```

This regenerates `public/resume/Syed-Najeeb-Ahmed-Resume.pdf` from the same underlying content.

## Fonts

This build environment has no outbound access to Google Fonts, so curated **system font stacks**
are used (see `--font-display` / `--font-body` / `--font-mono` in `app/globals.css`) — they render
crisply with zero network dependency. To use Google Fonts (e.g. Space Grotesk + Inter + IBM Plex
Mono) once deployed somewhere with font access, import `next/font/google` in `app/layout.tsx` and
wire the generated `variable` class names into the `<body>` tag.

## Deployment

The app is a standard Next.js project — deploy to Vercel, Netlify, or any Node host. For a static
export (no server features are used, so this works out of the box):

```bash
# in next.config.js, add: output: "export"
npm run build
```

The `out/` directory can then be hosted anywhere static files are served (e.g. Surge, GitHub Pages,
S3 + CloudFront).
