"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import { BLUEPRINT, FAQS } from "@/lib/blueprint";
import { PAYMENT_LINKS, type PlanId } from "@/lib/config";

const PLANS = [
  {
    id: "college",
    title: "College Cohort",
    price: "$300",
    badge: null,
    subtext: "5-week intensive cohort for college students.",
    bullets: [
      "5 live sessions on precision targeting, branding, networking, and interview prep",
      "Action templates, scripts, and checklists",
      "Every session recording + downloadable resources after each week",
    ],
    cta: "Join College Cohort",
  },
  {
    id: "high-school",
    title: "High School Cohort",
    price: "$450",
    badge: "Fall Discount",
    subtext: "5-week guided strategy sprint for high school students and families.",
    bullets: [
      "Clarity on academic and extracurricular positioning",
      "Guidance on personal brand and story for applications",
      "Every session recording + downloadable resources after each week",
    ],
    cta: "Join High School Cohort",
  },
];

function selectPlan(planId: PlanId) {
  const link = PAYMENT_LINKS[planId];
  if (link) {
    window.open(link, "_blank", "noopener");
    return;
  }
  // No payment link configured yet — route interest to the contact form
  // with the matching role pre-selected.
  window.dispatchEvent(new CustomEvent("select-plan", { detail: planId }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}

export default function Plans() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [openWeek, setOpenWeek] = useState<number | null>(null);

  return (
    <section id="plans" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="section-kicker">Plans</p>
        <h2 className="section-title">A 5-week, high-leverage investment.</h2>
        <p className="mt-4 max-w-2xl text-silver-dim">
          Flat fee. No hourly negotiation. One system, five weeks, a
          market-tested roadmap at the end.
        </p>
      </Reveal>

      {/* Pricing cards */}
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {PLANS.map((plan, i) => (
          <Reveal key={plan.id} delay={0.1 + i * 0.1}>
            <div className="glass glass-hover relative flex h-full flex-col p-8 sm:p-10">
              {plan.badge && (
                <span className="absolute right-6 top-6 rounded-full bg-emerald px-3 py-1 text-xs font-bold text-black">
                  {plan.badge}
                </span>
              )}
              <h3 className="text-xl font-semibold text-white">{plan.title}</h3>
              <p className="mt-4 text-5xl font-bold text-white">
                {plan.price}
                <span className="ml-2 text-base font-normal text-silver-dim">
                  flat
                </span>
              </p>
              <p className="mt-3 text-sm text-silver-dim">{plan.subtext}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-sm">
                    <span className="mt-0.5 text-emerald">✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => selectPlan(plan.id as PlanId)}
                className="btn-primary mt-8 w-full"
              >
                {plan.cta}
              </button>
              <p className="mt-3 text-center text-xs text-silver-dim">
                {PAYMENT_LINKS[plan.id as PlanId]
                  ? "Secure checkout powered by Stripe."
                  : "Checkout opening soon — reach out below to reserve your spot."}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* 5-week blueprint */}
      <Reveal className="mt-20">
        <h3 className="text-center text-2xl font-bold text-white">
          The 5-Week Career Blueprint
        </h3>
        <p className="mx-auto mt-3 max-w-2xl text-center text-silver-dim">
          From &ldquo;I&apos;m just hoping this works out&rdquo; to &ldquo;I
          know exactly what I&apos;m aiming for and how to get there.&rdquo;
        </p>
      </Reveal>
      <div className="mt-10 space-y-4">
        {BLUEPRINT.map((week, i) => {
          const isOpen = openWeek === i;
          return (
            <Reveal key={week.number} delay={0.05 * i}>
              <button
                onClick={() => setOpenWeek(isOpen ? null : i)}
                className="glass glass-hover w-full p-6 text-left sm:p-8"
              >
                <div className="flex items-center gap-5">
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-emerald/30 bg-emerald/10 font-bold text-emerald">
                    {week.number}
                  </span>
                  <div className="flex-1">
                    <p className="font-semibold text-white">
                      Week {week.number} — {week.title}
                    </p>
                    <p className="text-sm text-emerald">{week.hook}</p>
                  </div>
                  <span
                    className={`text-silver-dim transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    ▾
                  </span>
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="mt-5 text-sm leading-relaxed text-silver-dim">
                        {week.body}
                      </p>
                      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-emerald">
                        You&apos;ll walk away with
                      </p>
                      <ul className="mt-2 space-y-2">
                        {week.takeaways.map((t) => (
                          <li key={t} className="flex gap-3 text-sm">
                            <span className="text-emerald">—</span>
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </Reveal>
          );
        })}
      </div>

      {/* FAQ */}
      <Reveal className="mt-20">
        <h3 className="text-center text-2xl font-bold text-white">FAQ</h3>
      </Reveal>
      <div className="mx-auto mt-8 max-w-3xl space-y-3">
        {FAQS.map((faq, i) => {
          const isOpen = openFaq === i;
          return (
            <Reveal key={faq.question} delay={0.05 * i}>
              <button
                onClick={() => setOpenFaq(isOpen ? null : i)}
                className="glass w-full p-5 text-left transition duration-300 hover:border-emerald/40 sm:p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="font-medium text-white">{faq.question}</p>
                  <span
                    className={`text-emerald transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden pt-3 text-sm leading-relaxed text-silver-dim"
                    >
                      {faq.answer}
                    </motion.p>
                  )}
                </AnimatePresence>
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
