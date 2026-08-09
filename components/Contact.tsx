"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";

const ROLES = [
  { value: "", label: "I am a…" },
  { value: "college", label: "College student" },
  { value: "high-school", label: "High school student" },
  { value: "parent", label: "Parent" },
];

export default function Contact() {
  const [role, setRole] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onSelectPlan = (e: Event) => {
      const planId = (e as CustomEvent<string>).detail;
      setRole(planId === "college" ? "college" : "high-school");
    };
    window.addEventListener("select-plan", onSelectPlan);
    return () => window.removeEventListener("select-plan", onSelectPlan);
  }, []);

  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-24">
      <Reveal>
        <p className="section-kicker">Contact</p>
        <h2 className="section-title">Ready to design your own access?</h2>
        <p className="mt-4 text-silver-dim">
          Tell me where you are and where you want to go. Cohort members also
          get access to the internal portal with session recordings and
          resources.
        </p>
      </Reveal>
      <Reveal delay={0.1} className="mt-10">
        <div className="glass p-8 sm:p-10">
          {submitted ? (
            <div className="py-10 text-center">
              <p className="text-2xl font-semibold text-emerald">
                Message received.
              </p>
              <p className="mt-3 text-silver-dim">
                I&apos;ll get back to you shortly. Watch your inbox.
              </p>
            </div>
          ) : (
            <form
              className="grid gap-5 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <input
                required
                type="text"
                placeholder="Name"
                className="rounded-xl border border-silver/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-silver-dim outline-none transition focus:border-emerald/60"
              />
              <input
                required
                type="email"
                placeholder="Email"
                className="rounded-xl border border-silver/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-silver-dim outline-none transition focus:border-emerald/60"
              />
              <select
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="rounded-xl border border-silver/15 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald/60 sm:col-span-2"
              >
                {ROLES.map((r) => (
                  <option key={r.value} value={r.value} disabled={r.value === ""}>
                    {r.label}
                  </option>
                ))}
              </select>
              <textarea
                required
                rows={4}
                placeholder="Short message — where are you now, and what are you aiming for?"
                className="rounded-xl border border-silver/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-silver-dim outline-none transition focus:border-emerald/60 sm:col-span-2"
              />
              <button type="submit" className="btn-primary sm:col-span-2">
                Send Message
              </button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
