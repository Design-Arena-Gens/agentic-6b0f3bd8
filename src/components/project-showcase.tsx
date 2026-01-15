import type { FocusArea, ProjectHighlight } from "@/lib/data";
import { ExternalLink, Gauge, Target, TrendingUp } from "lucide-react";

const focusBadges: Record<FocusArea, { label: string; accent: string }> = {
  Product: { label: "Product", accent: "bg-emerald-500/10 text-emerald-500" },
  AI: { label: "AI Systems", accent: "bg-purple-500/10 text-purple-400" },
  Engineering: {
    label: "Engineering",
    accent: "bg-sky-500/10 text-sky-400",
  },
  Growth: { label: "Growth", accent: "bg-amber-500/10 text-amber-400" },
};

const metricIcons = [Gauge, Target, TrendingUp];

interface ProjectShowcaseProps {
  items: ProjectHighlight[];
  focus: FocusArea | "All";
}

export function ProjectShowcase({ items, focus }: ProjectShowcaseProps) {
  const filtered =
    focus === "All"
      ? items
      : items.filter((project) => project.focus.includes(focus));

  return (
    <section className="card space-y-8">
      <div className="flex flex-col gap-2">
        <div className="badge w-fit bg-amber-100/70 text-amber-700 dark:bg-amber-500/10 dark:text-amber-200">
          Signature work
        </div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-50">
          Selected outcomes
        </h2>
        <p className="prose-muted text-base">
          Vector snapshots of product, AI, and experimentation systems that
          pulled top-line metrics forward while keeping quality bars high.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="flex flex-col gap-6 rounded-2xl border border-slate-200/80 bg-white/70 p-6 transition hover:-translate-y-1 hover:border-emerald-300/70 hover:shadow-xl dark:border-slate-800/70 dark:bg-slate-900/40 dark:hover:border-emerald-500/50"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2 text-xs">
                {project.focus.map((area) => (
                  <span
                    key={area}
                    className={`rounded-full px-3 py-1 font-medium ${focusBadges[area].accent}`}
                  >
                    {focusBadges[area].label}
                  </span>
                ))}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                {project.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.description}
              </p>
            </div>

            <ul className="space-y-3">
              {project.metrics.map((metric, index) => {
                const Icon = metricIcons[index % metricIcons.length];
                return (
                  <li
                    key={metric.label}
                    className="flex items-center gap-3 rounded-xl border border-transparent bg-emerald-500/5 px-3 py-2 text-sm text-emerald-700 dark:text-emerald-200"
                  >
                    <Icon className="h-4 w-4" />
                    <span className="font-medium">{metric.label}</span>
                    <span className="ml-auto font-semibold text-slate-900 dark:text-slate-50">
                      {metric.value}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-200/70 bg-white/60 px-3 py-1 dark:border-slate-700/70 dark:bg-slate-900/60"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-300 dark:hover:text-emerald-200"
              >
                Visit live experience
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
