"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import { storyMissions } from "@/data/missions/story-missions";
import { sideMissions } from "@/data/missions/side-missions";
import SpoilerWarning from "@/components/missions/SpoilerWarning";
import {
  Search,
  ArrowLeft,
  BookOpen,
  MapPin,
  ShieldCheck,
} from "lucide-react";

export default function MissionSearchPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMissions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const allMissions = [
      ...storyMissions.map((mission) => ({
        id: mission.id,
        title: mission.title,
        description: mission.description,
        character: mission.protagonists,
        type: "Story Mission",
        verified: mission.verified,
      })),
      ...sideMissions.map((mission) => ({
        id: mission.id,
        title: mission.title,
        description: mission.description,
        character: mission.associatedCharacter,
        type: "Side Mission",
        verified: mission.verified,
      })),
    ];

    if (!query) return allMissions;

    return allMissions.filter((mission) =>
      [
        mission.title,
        mission.description,
        mission.character,
        mission.type,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen">
      <MainHeader />

      <main className="mx-auto min-h-[70vh] max-w-7xl px-5 pb-20 pt-12 sm:px-8">
        <div className="mb-8">
  <SpoilerWarning
    level="major"
    title="Story Spoiler Protection"
  >
    <p className="text-sm leading-6 text-[var(--foreground)]">
      Mission details may reveal important GTA VI story events.
      Continue only if you are comfortable with story spoilers.
    </p>
  </SpoilerWarning>
</div>
        <Link
          href="/missions"
          className="inline-flex items-center gap-2 text-sm font-semibold text-purple-400 transition hover:text-purple-300"
        >
          <ArrowLeft size={17} />
          Back to Missions
        </Link>

        <section className="mt-8 rounded-3xl border border-purple-500/20 bg-gradient-to-br from-[#171329] via-[#101421] to-[#101c2c] px-6 py-12 text-center sm:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/15 text-purple-400">
            <Search size={28} />
          </div>

          <h1 className="mt-6 text-3xl font-black text-white sm:text-5xl">
            MISSION SEARCH
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Search GTA VI story missions and side missions by name,
            description, or character.
          </p>

          <div className="mx-auto mt-8 flex max-w-2xl items-center gap-3 rounded-2xl border border-purple-400/20 bg-[#080A12]/80 px-4 py-4 focus-within:border-purple-400/60">
            <Search className="shrink-0 text-purple-400" size={21} />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search missions or characters..."
              aria-label="Search missions"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="shrink-0 text-xs font-bold text-purple-400 hover:text-purple-300"
              >
                CLEAR
              </button>
            )}
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-purple-400">
                DATABASE
              </span>
              <h2 className="mt-2 text-2xl font-black text-[var(--foreground)]">
                Search Results
              </h2>
            </div>

            <span className="rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-xs font-bold text-purple-400">
              {filteredMissions.length} RESULTS
            </span>
          </div>

          {filteredMissions.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMissions.map((mission) => (
                <article
                  key={`${mission.type}-${mission.id}`}
                  className="rounded-2xl border border-purple-500/15 bg-[var(--card)] p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs font-bold text-purple-400">
                      {mission.type}
                    </span>

                    {mission.verified && (
                      <ShieldCheck
                        size={17}
                        className="text-green-500"
                        aria-label="Verified"
                      />
                    )}
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[var(--foreground)]">
                    {mission.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {mission.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
                    <MapPin size={14} />
                    {mission.character}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-purple-500/25 bg-[var(--card)] px-6 py-16 text-center">
              <BookOpen
                size={38}
                className="mx-auto text-purple-400/70"
              />

              <h3 className="mt-5 text-lg font-bold text-[var(--foreground)]">
                {searchQuery
                  ? "No Matching Missions Found"
                  : "Mission Database Coming Soon"}
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-400">
                {searchQuery
                  ? "Try another mission name or character."
                  : "Verified GTA VI mission information will appear here as the database is updated."}
              </p>
            </div>
          )}
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}