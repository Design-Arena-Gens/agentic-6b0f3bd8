import { testimonials } from "@/lib/data";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="card space-y-8">
      <div className="flex flex-col gap-2">
        <div className="badge w-fit bg-rose-100/70 text-rose-700 dark:bg-rose-500/10 dark:text-rose-200">
          Signal
        </div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-50">
          Words from collaborators
        </h2>
        <p className="prose-muted text-base">
          Partner feedback from founders, CTOs, and design leaders across growth
          stages.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <blockquote
            key={testimonial.id}
            className="flex flex-col gap-4 rounded-2xl border border-slate-200/70 bg-white/70 p-6 text-sm leading-relaxed text-slate-600 transition hover:-translate-y-1 hover:border-emerald-300/70 hover:shadow-xl dark:border-slate-800/70 dark:bg-slate-900/40 dark:text-slate-300 dark:hover:border-emerald-500/50"
          >
            <Quote className="h-6 w-6 text-emerald-500" />
            <p className="line-clamp-6 text-slate-700 dark:text-slate-200">
              “{testimonial.quote}”
            </p>
            <footer className="mt-auto text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {testimonial.name}
              </span>
              <span className="mx-1 text-slate-400">•</span>
              {testimonial.title}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
