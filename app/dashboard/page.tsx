import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ACTION_ITEMS, SESSIONS, TIMELINE } from "@/lib/dashboard";

export const metadata = {
  title: "Mission Control — Caleb's Career Consulting",
};

const STATUS_LABEL = {
  completed: "Completed",
  in_progress: "In Progress",
  upcoming: "Upcoming",
} as const;

export default function Dashboard() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 pb-20">
      {/* Top bar */}
      <header className="flex items-center justify-between py-6">
        <Link href="/" className="text-sm font-semibold text-white">
          Caleb&apos;s <span className="text-emerald">Career Consulting</span>
        </Link>
        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-silver-dim sm:block">
            Cohort Member
          </span>
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald/40 bg-emerald/10 text-sm font-bold text-emerald">
            C
          </div>
        </div>
      </header>

      <div className="glass mb-8 border-emerald/25 p-4 text-center text-sm text-silver-dim">
        Preview with sample data — secure login (Clerk) and live cohort data
        (Supabase) arrive in v2.
      </div>

      <Reveal>
        <h1 className="text-3xl font-bold text-white">Mission Control</h1>
        <p className="mt-2 text-silver-dim">
          Your 5-week blueprint, session recordings, and action items — all in
          one place.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-5">
        {/* Progress timeline */}
        <Reveal className="lg:col-span-2" delay={0.05}>
          <div className="glass h-full p-8">
            <h2 className="text-lg font-semibold text-white">
              5-Week Progress
            </h2>
            <ol className="mt-6 space-y-1">
              {TIMELINE.map((week, i) => {
                const isCurrent = week.status === "in_progress";
                const isDone = week.status === "completed";
                return (
                  <li key={week.number} className="relative flex gap-4 pb-6">
                    {i < TIMELINE.length - 1 && (
                      <span
                        className={`absolute left-[15px] top-8 h-full w-px ${
                          isDone ? "bg-emerald/50" : "bg-silver/15"
                        }`}
                      />
                    )}
                    <span
                      className={`z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                        isCurrent
                          ? "border-emerald bg-emerald/15 text-emerald shadow-emerald-glow"
                          : isDone
                            ? "border-silver/40 bg-silver/10 text-silver"
                            : "border-silver/15 text-silver-dim"
                      }`}
                    >
                      {isDone ? "✓" : week.number}
                    </span>
                    <div>
                      <p
                        className={`font-medium ${
                          isCurrent ? "text-emerald" : "text-white"
                        }`}
                      >
                        Week {week.number} — {week.title}
                      </p>
                      <p className="mt-1 text-sm text-silver-dim">
                        {week.objective}
                      </p>
                      <span
                        className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          isCurrent
                            ? "bg-emerald/15 text-emerald"
                            : isDone
                              ? "bg-silver/10 text-silver"
                              : "bg-white/5 text-silver-dim"
                        }`}
                      >
                        {STATUS_LABEL[week.status]}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>

        {/* Session library + action items */}
        <div className="space-y-6 lg:col-span-3">
          <Reveal delay={0.1}>
            <div className="glass p-8">
              <h2 className="text-lg font-semibold text-white">
                Session Library
              </h2>
              <div className="mt-6 space-y-4">
                {SESSIONS.map((session) => (
                  <div
                    key={session.id}
                    className="glass glass-hover flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-medium text-white">{session.title}</p>
                      <p className="mt-1 text-xs text-silver-dim">
                        {session.date} · {session.keyWin}
                      </p>
                    </div>
                    <div className="flex flex-shrink-0 gap-3">
                      <button className="rounded-full border border-emerald/40 px-4 py-1.5 text-xs font-semibold text-emerald transition hover:bg-emerald/10">
                        Watch Recording
                      </button>
                      <button className="rounded-full border border-silver/25 px-4 py-1.5 text-xs font-semibold text-silver transition hover:border-silver/50">
                        Resources
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="glass p-8">
              <h2 className="text-lg font-semibold text-white">
                This Week&apos;s Action Items
              </h2>
              <ul className="mt-5 space-y-3">
                {ACTION_ITEMS.map((item) => (
                  <li key={item} className="flex gap-3 text-sm">
                    <span className="mt-0.5 text-emerald">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
