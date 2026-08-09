"use client";

import { motion } from "framer-motion";

// Drop the real professional headshot into /public (e.g. headshot.jpg)
// and update this path — the animation stays the same.
const HEADSHOT_SRC = "/headshot.svg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-12 px-6 pb-16 pt-32 lg:flex-row lg:gap-16"
    >
      <motion.div
        className="flex-1 text-center lg:text-left"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <p className="section-kicker">Caleb&apos;s Career Consulting</p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
          Design Your Own{" "}
          <span className="bg-gradient-to-r from-emerald to-emerald-deep bg-clip-text text-transparent">
            Access.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-silver-dim lg:mx-0">
          Precision over spray-and-pray. Visibility over hoping. A 5-week
          system that turns your brand into a signal top companies can&apos;t
          ignore.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
          <a href="#plans" className="btn-primary">
            Join The Next Cohort
          </a>
          <a href="#wins" className="btn-ghost">
            See The Wins
          </a>
        </div>
      </motion.div>

      {/* Headshot: slide-up + ease-in opacity per spec (~700ms) */}
      <motion.div
        className="relative w-full max-w-sm flex-shrink-0"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="absolute -inset-4 rounded-3xl bg-emerald/10 blur-2xl" />
        <div className="glass glass-hover relative overflow-hidden rounded-3xl p-2">
          <img
            src={HEADSHOT_SRC}
            alt="Caleb — professional headshot"
            className="aspect-[4/5] w-full rounded-2xl object-cover"
          />
          <div className="pointer-events-none absolute inset-x-2 bottom-2 rounded-b-2xl bg-gradient-to-t from-black/70 to-transparent p-5 pt-14">
            <p className="text-sm font-semibold text-white">Caleb Nwasike</p>
            <p className="text-xs text-emerald">
              Bloomberg · Gallagher · 1st Place, BofA Code-A-Thon
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
