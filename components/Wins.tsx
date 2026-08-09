import Reveal from "./Reveal";
import { WINS } from "@/lib/wins";

export default function Wins() {
  return (
    <section id="wins" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="section-kicker">Wins</p>
        <h2 className="section-title">Real signals of performance.</h2>
        <p className="mt-4 max-w-2xl text-silver-dim">
          Not theory. Verified outcomes from playing the game smarter.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {WINS.map((win, i) => (
          <Reveal key={win.title} delay={0.1 + i * 0.08}>
            <div className="glass glass-hover h-full p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-emerald/30 bg-emerald/10 text-lg font-bold text-emerald">
                {win.monogram}
              </div>
              <h3 className="mt-6 text-lg font-semibold text-white">
                {win.title}
              </h3>
              <p className="mt-2 text-sm text-silver-dim">{win.context}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
