"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, BookOpen, CalendarDays, Trash2 } from "lucide-react";

import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

interface HistoryArticle {
  articleId: string;
  articleTitle: string;
  articleSlug: string;
  articleCategory: string;
  readAt: string;
}

export default function ReadingHistoryPage() {
  const [history, setHistory] = useState<HistoryArticle[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("gta-vi-world-reading-history");
      if (saved) setHistory(JSON.parse(saved));
    } catch (error) {
      console.error("Reading history could not be loaded:", error);
    }
  }, []);

  function clearHistory() {
    localStorage.removeItem("gta-vi-world-reading-history");
    setHistory([]);
  }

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

          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-3 flex items-center gap-2 text-purple-400">
                <BookOpen size={20} />
                <span className="text-sm font-semibold uppercase tracking-wider">
                  Personal Library
                </span>
              </div>

              <h1 className="text-3xl font-bold sm:text-5xl">
                Reading History
              </h1>

              <p className="mt-3 text-gray-400">
                Continue reading articles you have visited.
              </p>
            </div>

            {history.length > 0 && (
              <button
                onClick={clearHistory}
                className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
              >
                <Trash2 size={16} />
                Clear History
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-16 text-center">
              <BookOpen className="mx-auto mb-5 text-purple-400" size={42} />
              <h2 className="text-xl font-semibold">
                No Reading History Yet
              </h2>
              <p className="mt-3 text-gray-400">
                Articles you visit will appear here.
              </p>
              <Link
                href="/news"
                className="mt-6 inline-flex rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-500"
              >
                Explore News
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((article) => (
                <div
                  key={article.articleId}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-purple-500/30"
                >
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-semibold text-purple-400">
                      {article.articleCategory}
                    </span>

                    <h2 className="mt-2 text-lg font-semibold">
                      {article.articleTitle}
                    </h2>

                    <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                      <CalendarDays size={14} />
                      {new Date(article.readAt).toLocaleString()}
                    </div>
                  </div>

                  <Link
                    href={`/news/${article.articleSlug}`}
                    className="rounded-xl border border-purple-500/30 px-4 py-2 text-sm font-semibold text-purple-400 transition hover:bg-purple-500/10"
                  >
                    Continue Reading
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}