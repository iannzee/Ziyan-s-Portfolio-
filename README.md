# Ziyan Patel — Portfolio

Personal portfolio site, built with Next.js. Dark, terminal-inspired single page covering my projects, skills, and experience.

## Features

- **Model Cards** — each project is presented like an ML model card: problem, architecture notes, pipeline stages, and stack.
- **Command palette** — press `Ctrl+K` (or `Cmd+K` on Mac) to jump to sections, copy contact info, or open links, without scrolling.
- **Fully responsive** — the layout collapses cleanly on mobile; the telemetry bar and palette work on touch too.
- **Single content source** — every piece of text on the site lives in one file (`src/lib/data.ts`), synced with my resume.

## Tech Stack

- [Next.js](https://nextjs.org/) 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- SVG for the hero artwork and pipeline diagrams (no image assets)

## Getting Started

Requires Node.js 18.18 or later.

```bash
git clone https://github.com/iannzee/portfolio.git
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # fonts, metadata, page shell
│   ├── page.tsx          # section layout and headers
│   └── globals.css       # theme, Tailwind, custom effects
├── components/
│   ├── BatLanding.tsx    # animated hero emblem + storm effect
│   ├── Hero.tsx          # intro, summary, action buttons
│   ├── ModelCard.tsx     # expandable project cards
│   ├── PipelineDiagram.tsx
│   ├── Skills.tsx
│   ├── Timeline.tsx
│   ├── CommandPalette.tsx
│   ├── TelemetryBar.tsx
│   └── Footer.tsx
└── lib/
    └── data.ts           # all site content lives here
```

## Customizing

If you want to adapt this for yourself, you only need to touch two places:

1. `src/lib/data.ts` — name, contact details, projects, timeline, skills, education.
2. `src/app/layout.tsx` — page title, meta description, and social preview text.

Everything else reads from those files.

## Deployment

The site is deployed on [Vercel](https://vercel.com/). Any push to the main branch triggers a fresh deployment automatically. To deploy your own copy: push the repo to GitHub, import it at vercel.com, and accept the defaults — Vercel detects Next.js on its own.

## Contact

- Email: ziyanpatel10t@gmail.com
- GitHub: [iannzee](https://github.com/iannzee)
- Resume: [resume.pdf](public/resume.pdf)
