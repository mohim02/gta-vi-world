"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Newspaper, ArrowLeft } from "lucide-react";

import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

import { officialAnnouncements } from "@/data/news/announcements";
import { gameUpdates } from "@/data/news/game-updates";
import { patchInformation } from "@/data/news/patch-information";
import { trailerAnnouncements } from "@/data/news/trailers";
import { industryNews } from "@/data/news/industry-news";
import { gameRumours } from "@/data/news/rumours";

const allNews = [
  ...officialAnnouncements.map((item) => ({
    id: item.id,
    title: item.title,
    summary: item.summary,
    category: "Official Announcements",
    type: "announcement",
  })),
  ...gameUpdates.map((item) => ({
    id: item.id,
    title: item.title,
    summary: item.summary,
    category: "Game Updates",
    type: "update",
  })),
  ...patchInformation.map((item) => ({
    id: item.id,
    title: item.title,
    summary: item.summary,
    category: "Patch Information",
    type: "patch",
  })),
  ...trailerAnnouncements.map((item) => ({
    id: item.id,
    title: item.title,
    summary: item.description,
    category: "Trailers",
    type: "trailer",
  })),
  ...industryNews.map((item) => ({
    id: item.id,
    title: item.title,
    summary: item.summary,
    category: "Gaming Industry",
    type: "industry",
  })),
  ...gameRumours.map((item) => ({
    id: item.id,
    title: item.title,
    summary: item.summary,
    category: "Rumours",
    type: "rumour",
  })),
];

const categories = [
  "All Categories",
  "Official Announcements",
  "Game Updates",
  "Patch Information",
  "Trailers",
  "Gaming Industry",
  "Rumours",
];

export default function NewsSearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");

  const filteredNews = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return allNews.filter((item) => {
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === "All Categories" ||
        item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <>
      <MainHeader />

      <main className="min-h-screen px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/news"
            className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-purple-400"
          >
            <ArrowLeft size={17} />
            Back to News
          </Link>

          <section className="mb-12 text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
              <Newspaper size={16} />
              NEWS DATABASE
            </div>

            <h1 className="text-4xl font-bold sm:text-5xl">
              Search <span className="text-purple-400">News</span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-gray-400">
              Find GTA VI announcements, updates, trailers and industry news.
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
            <label htmlFor="news-search" className="mb-3 block text-sm font-medium">
              Search news articles
            </label>

            <div className="relative">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                id="news-search"
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by title, keyword or topic..."
                className="w-full rounded-xl border border-white/10 bg-black/20 py-4 pl-12 pr-4 text-white outline-none transition placeholder:text-gray-500 focus:border-purple-400/60"
              />
            </div>

            <div className="mt-5">
              <label htmlFor="news-category" className="mb-3 block text-sm font-medium">
                Filter by category
              </label>

              <select
                id="news-category"
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#101421] px-4 py-3 text-white outline-none focus:border-purple-400/60"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </section>

          <section className="mt-10">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold">Search Results</h2>
              <span className="text-sm text-gray-400">
                {filteredNews.length} results
              </span>
            </div>

            {filteredNews.length > 0 ? (
              <div className="grid gap-4">
                {filteredNews.map((item) => (
                  <article
                    key={`${item.type}-${item.id}`}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-purple-400/30"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
                      {item.category}
                    </span>

                    <h3 className="mt-2 text-lg font-semibold">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      {item.summary}
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-white/15 px-6 py-14 text-center">
                <Newspaper size={35} className="mx-auto text-gray-500" />

                <h3 className="mt-5 text-xl font-semibold">
                  {allNews.length === 0
                    ? "News Database Coming Soon"
                    : "No News Found"}
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-400">
                  {allNews.length === 0
                    ? "News entries will appear here when verified information is added to the database."
                    : "Try another keyword or select a different category."}
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}