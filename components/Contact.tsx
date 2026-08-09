"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";

const ROLES = [
  { value: "", label: "I am a…" },
  { value: "college", label: "College student" },
  { value: "high-school", label: "High school student" },
  { value: "parent", label: "Parent" },
];

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [role, setRole] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const onSelectPlan = (e: Event) => {
      const planId = (e as CustomEvent<string>).detail;
      setRole(planId === "college" ? "college" : "high-school");
    };
    window.addEventListener("select-plan", onSelectPlan);
    return () => window.removeEventListener("select-plan", onSelectPlan);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          role,
          message: data.get("message"),
        }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(body?.error ?? "Something went wrong.");
      }
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-24">
      <Reveal>
        <p className="section-kicker">Contact</p>
        <h2 className="section-title">Ready to design your own access?</h2>
        <p className="mt-4 text-silver-dim">
          Tell me where you are and where you want to go. Cohort members get
          every session recording and resource pack, delivered weekly.
        </p>
      </Reveal>
      <Reveal delay={0.1} className="mt-10">
        <div className="glass p-8 sm:p-10">
          {status === "sent" ? (
            <div className="py-10 text-center">
              <p className="text-2xl font-semibold text-emerald">
                Message received.
              </p>
              <p className="mt-3 text-silver-dim">
                I&apos;ll get back to you shortly. Watch your inbox.
              </p>
            </div>
          ) : (
            <form className="grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
              <input
                required
                name="name"
                type="text"
                placeholder="Name"
                className="rounded-xl border border-silver/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-silver-dim outline-none transition focus:border-emerald/60"
              />
              <input
                required
                name="email"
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
                name="message"
                rows={4}
                placeholder="Short message — where are you now, and what are you aiming for?"
                className="rounded-xl border border-silver/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-silver-dim outline-none transition focus:border-emerald/60 sm:col-span-2"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-primary sm:col-span-2 disabled:pointer-events-none disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send Message"}
              </button>
              {status === "error" && (
                <p className="text-center text-sm text-red-400/90 sm:col-span-2">
                  {errorMsg}
                </p>
              )}
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
