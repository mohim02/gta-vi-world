"use client";

import { useState, type ReactNode } from "react";
import { ShieldAlert, Eye, EyeOff } from "lucide-react";

interface SpoilerWarningProps {
  level?: "minor" | "major";
  title?: string;
  children: ReactNode;
}

export default function SpoilerWarning({
  level = "major",
  title = "Spoiler Warning",
  children,
}: SpoilerWarningProps) {
  const [revealed, setRevealed] = useState(false);

  const isMajor = level === "major";

  return (
    <section
      className={`overflow-hidden rounded-2xl border ${
        isMajor
          ? "border-red-500/25 bg-red-500/5"
          : "border-amber-500/25 bg-amber-500/5"
      }`}
      aria-label={title}
    >
      <div className="flex items-start gap-4 p-5 sm:p-6">
        <div
          className={`rounded-xl p-3 ${
            isMajor
              ? "bg-red-500/10 text-red-400"
              : "bg-amber-500/10 text-amber-400"
          }`}
        >
          <ShieldAlert size={24} />
        </div>

        <div className="min-w-0 flex-1">
          <span
            className={`text-xs font-bold tracking-wider ${
              isMajor ? "text-red-400" : "text-amber-400"
            }`}
          >
            {isMajor ? "MAJOR SPOILERS" : "MINOR SPOILERS"}
          </span>

          <h3 className="mt-1 text-lg font-bold text-[var(--foreground)]">
            {title}
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            {revealed
              ? "Spoiler content is now visible."
              : "This section contains story information that may reveal important game details."}
          </p>

          <button
            type="button"
            onClick={() => setRevealed((previous) => !previous)}
            aria-expanded={revealed}
            className={`mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
              isMajor
                ? "bg-red-500/15 text-red-400 hover:bg-red-500/25"
                : "bg-amber-500/15 text-amber-400 hover:bg-amber-500/25"
            }`}
          >
            {revealed ? <EyeOff size={17} /> : <Eye size={17} />}
            {revealed ? "Hide Spoilers" : "Reveal Spoilers"}
          </button>
        </div>
      </div>

      {revealed && (
        <div className="border-t border-white/10 p-5 sm:p-6">
          {children}
        </div>
      )}
    </section>
  );
}