import type { ExperienceMilestone, FocusArea } from "@/lib/data";

interface ExperienceTimelineProps {
  items: ExperienceMilestone[];
  focus: FocusArea | "All";
}

export function ExperienceTimeline({ items, focus }: ExperienceTimelineProps) {
  return (
    <section className="card space-y-8">
      <div className="flex flex-col gap-2">
        <div className="badge w-fit bg-purple-100/70 text-purple-700 dark:bg-purple-500/10 dark:text-purple-200">
          Tenure & impact
        </div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-50">
          Experience architecture
        </h2>
        <p className="prose-muted text-base">
          Snapshots from embedding with go-to-market squads, platform teams, and
          AI research partners to deliver compounding, measurable wins.
        </p>
      </div>

      <ol className="relative space-y-8 before:absolute before:left-3 before:top-3 before:h-[calc(100%-24px)] before:w-px before:bg-gradient-to-b before:from-emerald-400/60 before:via-emerald-200/40 before:to-transparent dark:before:from-emerald-500/50 dark:before:via-emerald-500/30">
        {items.map((experience) => {
          const isDimmed =
            focus !== "All" && !experience.focus.includes(focus as FocusArea);

          return (
            <li
              key={experience.id}
              className={`relative rounded-2xl border border-slate-200/70 bg-white/70 p-6 transition duration-200 dark:border-slate-800/70 dark:bg-slate-900/40 ${
                isDimmed
                  ? "opacity-50 grayscale"
                  : "hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl dark:hover:border-emerald-500/50"
              }`}
            >
              <span className="absolute left-0 top-6 h-3 w-3 -translate-x-1.5 rounded-full border-4 border-white bg-emerald-500 shadow-[0_0_0_6px_rgba(16,185,129,0.1)] dark:border-slate-900" />
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                    {experience.role}
                  </h3>
                  <p className="text-sm font-medium text-emerald-600 dark:text-emerald-300">
                    {experience.company}
                  </p>
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    {experience.start} — {experience.end}
                  </span>{" "}
                  · {experience.location}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                {experience.focus.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3 py-1 dark:border-emerald-500/40 dark:bg-emerald-500/10"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {experience.achievements.map((achievement) => (
                  <li key={achievement} className="flex gap-3">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
                {experience.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-200/60 bg-white/60 px-3 py-1 dark:border-slate-700/60 dark:bg-slate-900/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
