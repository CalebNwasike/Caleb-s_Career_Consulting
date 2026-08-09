// Stripe Payment Link URLs — one per cohort.
//
// Create them in the Stripe dashboard (Payment Links → New) or via the API,
// then paste the URLs here or set the env vars below (Vercel → Environment
// Variables). Test-mode links start with https://buy.stripe.com/test_...
// Swap in live-mode links at launch.
//
// While a link is empty, its plan button falls back to scrolling to the
// contact form, so the site keeps working before checkout is live.
export const PAYMENT_LINKS = {
  college: process.env.NEXT_PUBLIC_STRIPE_LINK_COLLEGE ?? "",
  "high-school": process.env.NEXT_PUBLIC_STRIPE_LINK_HIGH_SCHOOL ?? "",
} as const;

export type PlanId = keyof typeof PAYMENT_LINKS;
