import Reveal from "./Reveal";

export default function MyStory() {
  return (
    <section id="my-story" className="mx-auto max-w-4xl px-6 py-24">
      <Reveal>
        <div className="glass p-8 sm:p-14">
          <p className="section-kicker">My Story</p>
          <h2 className="section-title">The longform version.</h2>
          <p className="mt-8 text-lg leading-relaxed">
            If you&apos;ve scrolled this far, you&apos;re not casually
            browsing — you&apos;re serious. The full story of how I built
            access without the fancy school name is being written now, in my
            own words.
          </p>
          <p className="mt-4 text-silver-dim">
            Check back soon — or reach out above and I&apos;ll tell you in
            person.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
