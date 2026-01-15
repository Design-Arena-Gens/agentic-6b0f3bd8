"use client";

import { ResumeToolbar } from "@/components/resume-toolbar";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { ProjectShowcase } from "@/components/project-showcase";
import { ResumeHeader } from "@/components/resume-header";
import { SkillsGrid } from "@/components/skills-grid";
import { Testimonials } from "@/components/testimonials";
import {
  experiences,
  projects,
  type FocusArea,
  profile,
} from "@/lib/data";
import { useMemo, useState } from "react";

const focusAreas: (FocusArea | "All")[] = [
  "All",
  ...Array.from(
    new Set(
      [...experiences.flatMap((exp) => exp.focus), ...projects.flatMap((p) => p.focus)],
    ),
  ),
];

function FocusPicker({
  value,
  onChange,
}: {
  value: FocusArea | "All";
  onChange: (next: FocusArea | "All") => void;
}) {
  return (
    <div className="card flex flex-wrap items-center gap-3">
      <div className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        Focus lanes
      </div>
      <div className="flex flex-wrap gap-2">
        {focusAreas.map((area) => {
          const isActive = value === area;
          return (
            <button
              key={area}
              type="button"
              onClick={() => onChange(area)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                  : "border border-slate-200/60 bg-white/70 text-slate-600 hover:border-emerald-300 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-emerald-500"
              }`}
            >
              {area}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Home() {
  const [focus, setFocus] = useState<FocusArea | "All">("All");

  const filteredExperiences = useMemo(() => {
    if (focus === "All") return experiences;
    return experiences.filter((experience) =>
      experience.focus.includes(focus),
    );
  }, [focus]);

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-12 px-4 pb-24 pt-10 sm:px-6 lg:px-8">
      <ResumeToolbar />
      <ResumeHeader />
      <FocusPicker value={focus} onChange={setFocus} />
      <SkillsGrid />
      <ExperienceTimeline items={filteredExperiences} focus={focus} />
      <ProjectShowcase items={projects} focus={focus} />
      <Testimonials />
      <footer className="text-center text-sm text-slate-500 dark:text-slate-400">
        Built with curiosity & intention — let’s explore what{" "}
        <span className="font-semibold text-emerald-600 dark:text-emerald-300">
          {profile.name}
        </span>{" "}
        can help you ship next.
      </footer>
    </main>
  );
}
