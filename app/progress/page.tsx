"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Clock,
  Trash2,
} from "lucide-react";

import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

interface ProgressArticle {
  articleId: string;
  articleTitle: string;
  articleSlug: string;
  articleCategory: string;
  progress: number;
  updatedAt: string;
}

export default function ReadingProgressPage() {
  const [articles, setArticles] = useState<ProgressArticle[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("gta-vi-world-reading-progress");
      if (saved) setArticles(JSON.parse(saved));
    } catch (error) {
      console.error("Reading progress could not be loaded:", error);
    }
  }, []);

  function clearProgress() {
    localStorage.removeItem("gta-vi-world-reading-progress");
    setArticles([]);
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
                Reading Progress
              </h1>

              <p className="mt-3 text-gray-400">
                Track how much of each article you have read.
              </p>
            </div>

            {articles.length > 0 && (
              <button
                onClick={clearProgress}
                className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
              >
                <Trash2 size={16} />
                Clear Progress
              </button>
            )}
          </div>

          {articles.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-16 text-center">
              <BookOpen className="mx-auto mb-5 text-purple-400" size={42} />

              <h2 className="text-xl font-semibold">
                No Reading Progress Yet
              </h2>

              <p className="mt-3 text-gray-400">
                Start reading an article to track your progress.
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
              {articles.map((article) => (
                <div
                  key={article.articleId}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-purple-500/30"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-semibold text-purple-400">
                        {article.articleCategory}
                      </span>

                      <h2 className="mt-2 text-lg font-semibold">
                        {article.articleTitle}
                      </h2>
                    </div>

                    <span className="text-lg font-bold tabular-nums text-purple-400">
                      {article.progress}%
                    </span>
                  </div>

                  <div
                    className="mt-5 h-2 overflow-hidden rounded-full bg-white/10"
                    role="progressbar"
                    aria-valuenow={article.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${article.articleTitle} reading progress`}
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all"
                      style={{ width: `${article.progress}%` }}
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock size={14} />
                      {new Date(article.updatedAt).toLocaleString()}
                    </span>

                    <Link
                      href={`/news/${article.articleSlug}`}
                      className="rounded-xl border border-purple-500/30 px-4 py-2 text-sm font-semibold text-purple-400 transition hover:bg-purple-500/10"
                    >
                      Continue Reading
                    </Link>
                  </div>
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