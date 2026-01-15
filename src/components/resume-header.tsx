import { profile, highlights } from "@/lib/data";
import { Mail, MapPin, Phone, Share2 } from "lucide-react";

const contactItems = [
  {
    id: "email",
    label: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    id: "phone",
    label: profile.phone,
    href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`,
    icon: Phone,
  },
  {
    id: "location",
    label: profile.location,
    href: "https://maps.apple.com/?q=San+Francisco",
    icon: MapPin,
  },
  {
    id: "website",
    label: "Share profile",
    href: profile.website,
    icon: Share2,
  },
];

export function ResumeHeader() {
  return (
    <header className="card relative overflow-hidden">
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="absolute bottom-6 right-6 hidden h-32 w-32 rounded-full border border-emerald-400/30 sm:block" />
      <div className="relative flex flex-col gap-10 lg:flex-row">
        <div className="flex-1 space-y-6">
          <div className="space-y-2">
            <div className="badge w-fit">{profile.tags.join(" • ")}</div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
              {profile.name}
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              {profile.title}
            </p>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {profile.subtitle}
          </p>
          <div className="flex flex-wrap gap-4 text-sm">
            {contactItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.id === "website" ? "_blank" : undefined}
                rel={item.id === "website" ? "noreferrer" : undefined}
                className="group flex items-center gap-2 rounded-full border border-slate-200/70 px-4 py-2 text-slate-700 transition hover:border-emerald-400 hover:bg-emerald-50/60 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-emerald-500 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-200"
              >
                <item.icon className="h-4 w-4 group-hover:scale-105" />
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-wrap gap-4 rounded-2xl border border-slate-200/80 bg-white/70 p-6 dark:border-slate-800/80 dark:bg-slate-900/40">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="flex min-w-[140px] flex-1 flex-col rounded-xl border border-white/60 bg-emerald-50/40 p-4 text-sm text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-100/70 dark:border-white/5 dark:bg-slate-900/40 dark:text-slate-300 dark:hover:border-emerald-500/60 dark:hover:bg-emerald-500/10"
            >
              <span className="text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
                {item.label}
              </span>
              <span className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-50">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 rounded-2xl border border-slate-200/60 bg-slate-50/70 p-4 text-sm text-slate-700 dark:border-slate-800/60 dark:bg-slate-900/60 dark:text-slate-200">
        <strong className="mr-2 text-emerald-600 dark:text-emerald-300">
          Availability
        </strong>
        {profile.availability}
      </div>
    </header>
  );
}
