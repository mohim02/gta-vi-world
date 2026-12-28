"use client";

import { useMemo, useState } from "react";
import { Search, Activity, MapPin } from "lucide-react";

import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

import { hobbies } from "@/data/activities/hobbies";
import { sportsActivities } from "@/data/activities/sports";
import { businessActivities } from "@/data/activities/business";
import { randomEvents } from "@/data/activities/random-events";
import { collectibles } from "@/data/activities/collectibles";
import { hiddenDiscoveries } from "@/data/activities/discoveries";
import { activityGuides } from "@/data/activities/guides";

interface SearchResult {
  id: string;
  name: string;
  category: string;
  description: string;
  location?: string;
  type: string;
  verified: boolean;
}

export default function ActivitySearchPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const allResults: SearchResult[] = useMemo(
    () => [
      ...hobbies.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        description: item.description,
        location: item.location,
        type: "Hobby",
        verified: item.verified,
      })),
      ...sportsActivities.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        description: item.description,
        location: item.location,
        type: "Sport",
        verified: item.verified,
      })),
      ...businessActivities.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        description: item.description,
        location: item.location,
        type: "Business",
        verified: item.verified,
      })),
      ...randomEvents.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        description: item.description,
        location: item.location,
        type: "Random Event",
        verified: item.verified,
      })),
      ...collectibles.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        description: item.description,
        location: item.location,
        type: "Collectible",
        verified: item.verified,
      })),
      ...hiddenDiscoveries.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        description: item.description,
        location: item.location,
        type: "Discovery",
        verified: item.verified,
      })),
      ...activityGuides.map((item) => ({
        id: item.id,
        name: item.title,
        category: item.category,
        description: item.summary,
        type: "Guide",
        verified: item.verified,
      })),
    ],
    []
  );

  const filteredResults = allResults.filter((item) => {
    const query = searchQuery.toLowerCase().trim();

    return (
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.type.toLowerCase().includes(query) ||
      item.location?.toLowerCase().includes(query)
    );
  });

  return (
    <>
      <MainHeader />

      <main className="mx-auto min-h-[70vh] max-w-7xl px-5 py-16 sm:px-8">
        <section className="mb-12 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10 text-purple-400">
            <Search size={30} />
          </div>

          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-purple-400">
            Activity Intelligence
          </p>

          <h1 className="text-4xl font-black tracking-tight text-[var(--foreground)] sm:text-5xl">
            Search Activities
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Explore activities, hobbies, collectibles, discoveries and guides
            across GTA VI WORLD.
          </p>
        </section>

        <section className="mx-auto max-w-3xl">
          <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 transition focus-within:border-purple-500/60">
            <Search className="shrink-0 text-purple-400" size={22} />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search activities, categories, locations..."
              className="w-full bg-transparent text-sm text-[var(--foreground)] outline-none placeholder:text-slate-500"
              aria-label="Search activities"
            />
          </div>

          <div className="mt-5 flex items-center justify-between text-sm text-slate-400">
            <span>
              {filteredResults.length}{" "}
              {filteredResults.length === 1 ? "result" : "results"}
            </span>

            <span className="flex items-center gap-2">
              <Activity size={16} />
              All Categories
            </span>
          </div>
        </section>

        <section className="mx-auto mt-8 max-w-5xl">
          {filteredResults.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredResults.map((item) => (
                <article
                  key={`${item.type}-${item.id}`}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-purple-500/40"
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="rounded-lg bg-purple-500/10 px-3 py-1.5 text-xs font-bold text-purple-400">
                      {item.type}
                    </span>

                    <span className="text-xs text-slate-500">
                      {item.verified ? "Verified" : "Unverified"}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-[var(--foreground)]">
                    {item.name}
                  </h2>

                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {item.category}
                  </p>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>

                  {item.location && (
                    <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                      <MapPin size={14} />
                      {item.location}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center">
              <Search
                size={34}
                className="mx-auto mb-4 text-slate-500"
              />

              <h2 className="text-xl font-bold text-[var(--foreground)]">
                {searchQuery
                  ? "No Activities Found"
                  : "Activity Database Coming Soon"}
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-400">
                {searchQuery
                  ? "Try another search term or check your spelling."
                  : "Verified GTA VI activity information will appear here as the database grows."}
              </p>
            </div>
          )}
        </section>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}