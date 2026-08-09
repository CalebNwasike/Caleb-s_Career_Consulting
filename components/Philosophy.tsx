import Reveal from "./Reveal";

const PILLARS = [
  {
    title: "Quality over quantity",
    body: "Stop spraying applications. Start targeting aligned roles.",
  },
  {
    title: "Signal over noise",
    body: "Build a brand that recruiters can't ignore.",
  },
  {
    title: "Strategy over chance",
    body: "Move through the market like an architect, not a passenger.",
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <div className="glass p-8 text-center sm:p-14">
          <p className="section-kicker">Our Philosophy</p>
          <h2 className="section-title">The Architect&apos;s Approach</h2>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed">
            The Architect&apos;s Approach is about designing your own access.
            Technical skill is just the entry fee, but visibility is what
            actually opens the door. We focus on the art of precision,
            sharpening your brand into a signal that cuts through the noise
            and forces the market to take notice.
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={0.1 + i * 0.1}>
                <div className="glass glass-hover h-full p-6 text-left">
                  <p className="font-semibold text-white">{p.title}</p>
                  <p className="mt-2 text-sm text-silver-dim">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
