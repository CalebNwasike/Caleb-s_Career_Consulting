# Caleb's Career Consulting — v1

Premium, Apple-inspired career consulting site: black background, liquid-glass
UI, emerald green + frosted silver accents. Built with Next.js (App Router),
Tailwind CSS, and Framer Motion per the design + build specs.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## What's in v1

- **Single-page marketing site** (`/`) with anchored smooth-scroll sections:
  Home (hero), About, Philosophy ("The Architect's Approach"), Wins, Plans
  (pricing + 5-Week Career Blueprint + FAQ accordion), Contact, My Story.
- **Floating glass pill nav** with scrollspy — the active section gets an
  emerald underline glow.
- **Hero headshot animation** — slides up ~40px with an ease-in opacity ramp
  (~750ms) on load, sitting on a liquid-glass card with an emerald glow.
- **Data-driven Wins grid** — edit `lib/wins.ts` to add/remove wins; the grid
  re-renders automatically.
- **Mission Control preview** (`/dashboard`) — 5-week progress timeline,
  session library, and action items, rendered from sample data in
  `lib/dashboard.ts`.

## Replace the headshot

Drop your professional headshot into `public/` (e.g. `public/headshot.jpg`)
and update `HEADSHOT_SRC` at the top of `components/Hero.tsx`. A styled
placeholder (`public/headshot.svg`) ships in its place.

## Planned for v2 (per the implementation guide)

1. **Clerk** — sign up / sign in, protect `/dashboard`.
2. **Supabase** — cohorts, enrollments, sessions, progress tables + storage
   buckets for recordings and resources (signed URLs).
3. **Stripe** — on-site checkout (Elements) from the Plans cards; enrollment
   record on success, redirect to dashboard.
4. **Contact form backend** — the form currently confirms client-side only;
   wire it to an API route / email service.
5. Deploy on **Vercel**.

## Content sources

Copy and structure come from the project docs: `Website_information.md`
(About + 5-week blueprint copy), `Designbuild_spec.md` (visual system,
sections, FAQ), `Fullstack_implementation.md` (stack + build order), and
`Consulting.md` (business model + pricing).
