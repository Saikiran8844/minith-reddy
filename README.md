# Minith Reddy — Portfolio

Premium, motion-led portfolio for Minith Reddy, Social Media & Influencer Marketing Specialist.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · GSAP 3 (ScrollTrigger, SplitText) · Lenis smooth scroll

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Node 20.9+ required.

## Where things live

| Path | What it is |
| --- | --- |
| `lib/content.ts` | **All copy.** Resume facts, plus the reach figures Minith supplied (1,000+ creators, millions of views, South India). Edit text here only. |
| `lib/motion.ts` | GSAP plugin registration, reduced-motion + low-power helpers, loader → hero hand-off event |
| `components/Loader.tsx` | Welcome intro — "Welcome / స్వాగతం / स्वागत है", name reveal, counter, curtain lift |
| `components/RevealEngine.tsx` | Declarative scroll motion via `data-reveal` / `data-parallax` attributes |
| `components/Cursor.tsx`, `components/ui/Magnetic.tsx` | Custom cursor + magnetic buttons (desktop only) |
| `components/sections/*` | Hero, Intro, Reach, Experience (horizontal), Workflow (pinned 8 stages), Capabilities, Commerce, Social, About, Story, Contact |
| `public/images/` | Graded site images (portrait, Red Fort photo, brand marks) |
| `resources/` | Original photos, brand assets and the resume PDF (not served) |
| `app/fonts/` | Self-hosted Archivo (variable, width axis) + Instrument Serif |

## Adding LinkedIn / Instagram

They aren't on the resume, so they're blank. Paste real URLs into `profile.linkedin` / `profile.instagram` in `lib/content.ts` and they appear in the contact section automatically.

## Content rules

Everything factual comes from the resume or from Minith directly (reach figures). Visuals of feeds, DMs, briefs, calendars and storefronts are **labelled concept illustrations** — not client data. Don't add metrics, clients or results that aren't real.

## Motion & performance notes

- Animations use transforms, opacity and clip-path only; no animated filters.
- `prefers-reduced-motion` disables pinning, scrubbing and smooth scroll (static layouts are rendered instead).
- Touch / small / low-core devices get lighter parallax, no cursor, no pointer-tilt.
- Below-the-fold sections are code-split with `next/dynamic`; images go through `next/image` (AVIF/WebP, responsive sizes, lazy).
