"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Settings, Save } from "lucide-react";

export default function PreferencesPage() {
  const [theme, setTheme] = useState("dark");
  const [textSize, setTextSize] = useState("medium");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setTheme(localStorage.getItem("gta-vi-world-theme") || "dark");
    const savedTextSize =
  localStorage.getItem("gta-vi-world-text-size") || "medium";

setTextSize(savedTextSize);
document.documentElement.setAttribute("data-text-size", savedTextSize);
    const savedReducedMotion =
  localStorage.getItem("gta-vi-world-reduced-motion") === "true";

setReducedMotion(savedReducedMotion);
document.documentElement.setAttribute(
  "data-reduced-motion",
  String(savedReducedMotion)
);
  }, []);

  function handleSave() {
    localStorage.setItem("gta-vi-world-theme", theme);
    localStorage.setItem("gta-vi-world-text-size", textSize);
    localStorage.setItem(
      "gta-vi-world-reduced-motion",
      String(reducedMotion)
    );
  document.documentElement.setAttribute(
  "data-reduced-motion",
  String(reducedMotion)
    );
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-text-size", textSize);
    setMessage("Preferences saved successfully.");
  }

  return (
    <main className="min-h-screen ambient-background px-4 py-16">
      <div className="mx-auto w-full max-w-2xl">
        <Link
          href="/en/profile"
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-purple-400"
        >
          <ArrowLeft size={17} />
          Back to Profile
        </Link>

        <div className="preferences-panel rounded-2xl border border-white/10 bg-[#101421]/90 p-7 shadow-2xl backdrop-blur-xl sm:p-9">
          <div className="mb-8">
            <div className="mb-4 flex items-center gap-3 text-purple-400">
              <Settings size={22} />
              <span className="text-sm font-semibold uppercase tracking-wider">
                Personal Settings
              </span>
            </div>

            <h1 className="text-3xl font-bold text-white">
              User Preferences
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Customize your GTA VI WORLD experience.
            </p>
          </div>

          <div className="space-y-7">
            <div>
              <label
                htmlFor="theme"
                className="mb-2 block text-sm font-semibold text-slate-200"
              >
                Appearance Theme
              </label>

              <select
                id="theme"
                value={theme}
                onChange={(event) => setTheme(event.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#171D2D] px-4 py-3 text-white outline-none focus:border-purple-500"
              >
                <option value="dark">Dark Mode</option>
                <option value="light">Light Mode</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="textSize"
                className="mb-2 block text-sm font-semibold text-slate-200"
              >
                Reading Text Size
              </label>

              <select
                id="textSize"
                value={textSize}
                onChange={(event) => setTextSize(event.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#171D2D] px-4 py-3 text-white outline-none focus:border-purple-500"
              >
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
              </select>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div>
                <h2 className="font-semibold text-slate-200">
                  Reduced Motion
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Preference for fewer animations.
                </p>
              </div>

              <input
                type="checkbox"
                checked={reducedMotion}
                onChange={(event) => setReducedMotion(event.target.checked)}
                aria-label="Enable reduced motion preference"
                className="h-5 w-5 accent-purple-500"
              />
            </div>
          </div>

          {message && (
            <p role="status" className="mt-6 text-sm text-green-400">
              {message}
            </p>
          )}

          <button
            type="button"
            onClick={handleSave}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 font-semibold text-white transition hover:bg-purple-500"
          >
            <Save size={17} />
            Save Preferences
          </button>
        </div>
      </div>
    </main>
  );
}