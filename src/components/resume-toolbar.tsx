"use client";

import { profile } from "@/lib/data";
import { Check, Clipboard, Printer } from "lucide-react";
import { useState } from "react";

export function ResumeToolbar() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(profile.website);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (error) {
      console.error("Failed to copy resume URL", error);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="sticky top-6 z-50 flex items-center justify-between gap-4 rounded-full border border-slate-200/70 bg-white/90 p-2 backdrop-blur dark:border-slate-800/60 dark:bg-slate-900/80">
      <div className="flex items-center gap-3 px-3">
        <div className="badge bg-slate-900/90 text-white dark:bg-white/90 dark:text-slate-900">
          Agentic Resume
        </div>
        <span className="hidden text-sm text-slate-600 dark:text-slate-300 sm:block">
          Navigate focus areas & share Avery’s profile
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50/70 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-emerald-500 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-200"
        >
          <Printer className="h-4 w-4" />
          Print-ready
        </button>
        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-400"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              Copied
            </>
          ) : (
            <>
              <Clipboard className="h-4 w-4" />
              Copy URL
            </>
          )}
        </button>
      </div>
    </div>
  );
}
