import { skillClusters } from "@/lib/data";

export function SkillsGrid() {
  return (
    <section className="card space-y-8">
      <div className="flex flex-col gap-2">
        <div className="badge w-fit bg-blue-50/70 text-blue-700 dark:bg-blue-500/10 dark:text-blue-200">
          Core scopes
        </div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-50">
          Craft at a glance
        </h2>
        <p className="prose-muted text-base">
          The systems, rituals, and storytelling patterns that keep teams
          shipping with clarity and customer empathy.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {skillClusters.map((cluster) => (
          <article
            key={cluster.id}
            className="flex flex-col gap-4 rounded-2xl border border-slate-200/70 bg-white/70 p-5 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl dark:border-slate-800/70 dark:bg-slate-900/40 dark:hover:border-emerald-500/60"
          >
            <div>
              <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">
                {cluster.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {cluster.description}
              </p>
            </div>
            <ul className="mt-auto space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {cluster.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-xl border border-transparent p-2 transition hover:border-emerald-300/50 hover:bg-emerald-50/50 dark:hover:border-emerald-500/40 dark:hover:bg-emerald-500/10"
                >
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
