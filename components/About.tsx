import Reveal from "./Reveal";

const HIGHLIGHTS = [
  { stat: "Bloomberg", label: "Internship — global financial data at enterprise scale" },
  { stat: "Gallagher", label: "Internship — inside a global risk & insurance leader" },
  { stat: "1st Place", label: "Bank of America Code-A-Thon" },
  { stat: "5 Weeks", label: "From guessing to a market-tested plan" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="section-kicker">About</p>
        <h2 className="section-title">
          I don&apos;t care about the name on your diploma.
          <br className="hidden sm:block" /> I care about the system you&apos;re
          using.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-3" delay={0.1}>
          <div className="glass h-full p-8 sm:p-10">
            <p className="text-lg leading-relaxed">
              Most people think you need an Ivy League degree to break into the
              big leagues, but I did it differently. I cracked the code to
              Bloomberg and took first place in a Bank of America code-a-thon
              by playing the game smarter, not by relying on a fancy school
              name.
            </p>
            <p className="mt-6 text-lg leading-relaxed">
              Now I&apos;m handing over that same playbook. No fluff, no
              corporate speak, just the actual steps to build a brand and a
              skill set that makes top companies want you on their team.
            </p>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1 xl:grid-cols-2">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.stat} delay={0.15 + i * 0.08}>
              <div className="glass glass-hover flex h-full flex-col justify-center p-6">
                <p className="text-2xl font-bold text-emerald">{h.stat}</p>
                <p className="mt-2 text-sm text-silver-dim">{h.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
