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

## Payments (manual phase — Stripe Payment Links)

The plan buttons open Stripe Payment Links. Create one per cohort in the
Stripe dashboard (Payment Links → New; add a custom field like "Preferred
start Monday"), then paste the two URLs into `.env.local` / Vercel env vars
(see `.env.example`) or directly into `lib/config.ts`. While a link is
unset, its button falls back to the contact form, so the site keeps working.
Use test-mode links (`buy.stripe.com/test_...`) until launch, then swap for
live ones.

## Contact form

`app/api/contact/route.ts` forwards submissions through FormSubmit
(formsubmit.co) to `CONTACT_EMAIL` — no account or API key needed. The very
first submission triggers a one-time activation email; click its confirm
link and delivery works from then on.

## Planned for later (per the implementation guide)

1. **Clerk** — sign up / sign in, protect `/dashboard`.
2. **Supabase** — cohorts, enrollments, sessions, progress tables + storage
   buckets for recordings and resources (signed URLs).
3. **Stripe embedded checkout** — on-site Elements flow replacing Payment
   Links; enrollment record on success, redirect to dashboard.
4. Deploy on **Vercel**.

## Content sources

Copy and structure come from the project docs: `Website_information.md`
(About + 5-week blueprint copy), `Designbuild_spec.md` (visual system,
sections, FAQ), `Fullstack_implementation.md` (stack + build order), and
`Consulting.md` (business model + pricing).
