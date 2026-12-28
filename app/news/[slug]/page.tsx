import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import {
  ArrowLeft,
  CalendarDays,
  Newspaper,
  ShieldCheck,
} from "lucide-react";

import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import FavouriteButton from "@/components/favourites/FavouriteButton";
import ReadingHistoryTracker from "@/components/history/ReadingHistoryTracker";
import ReadingProgressTracker from "@/components/progress/ReadingProgressTracker";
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
    content: item.content,
    category: "Official Announcements",
    publishedAt: item.publishedAt,
    verified: item.verified,
    source: item.officialUrl,
  })),
  ...gameUpdates.map((item) => ({
    id: item.id,
    title: item.title,
    summary: item.summary,
    content: item.details,
    category: "Game Updates",
    publishedAt: item.publishedAt,
    verified: item.verified,
    source: item.officialUrl,
  })),
  ...patchInformation.map((item) => ({
    id: item.id,
    title: item.title,
    summary: item.summary,
    content: item.changes.join("\n\n"),
    category: "Patch Information",
    publishedAt: item.releasedAt,
    verified: item.verified,
    source: item.officialUrl,
  })),
  ...trailerAnnouncements.map((item) => ({
    id: item.id,
    title: item.title,
    summary: item.description,
    content: item.description,
    category: "Trailers",
    publishedAt: item.publishedAt,
    verified: item.verified,
    source: item.officialUrl || item.videoUrl,
  })),
  ...industryNews.map((item) => ({
    id: item.id,
    title: item.title,
    summary: item.summary,
    content: item.content,
    category: "Gaming Industry",
    publishedAt: item.publishedAt,
    verified: item.verified,
    source: item.articleUrl,
  })),
  ...gameRumours.map((item) => ({
    id: item.id,
    title: item.title,
    summary: item.summary,
    content: item.details,
    category: "Rumours",
    publishedAt: item.firstReportedAt || "",
    verified: item.status === "confirmed",
    source: undefined,
  })),
];

export function generateStaticParams() {
  const params = allNews.map((item) => ({
    slug: item.id,
  }));

  return params.length > 0
    ? params
    : [{ slug: "__news-placeholder__" }];
}
async function NewsMetadataConnection() {
  await connection();
  return null;
}
export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = allNews.find((item) => item.id === slug);

    if (!article && slug === "__news-placeholder__") {
    return (
      <Suspense fallback={null}>
        <NewsMetadataConnection />
      </Suspense>
    );
  }

  if (!article) {
    notFound();
  }

  return (
        <>
      <Suspense fallback={null}>
        <NewsMetadataConnection />
      </Suspense>
      <MainHeader />
      <main className="min-h-screen px-6 py-16">
        <article className="mx-auto max-w-4xl">
          <Link
            href="/news"
            className="mb-10 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-purple-400"
          >
            <ArrowLeft size={17} />
            Back to News
          </Link>
<ReadingProgressTracker
  articleId={article.id}
  articleTitle={article.title}
  articleSlug={article.id}
  articleCategory={article.category}
/>
          <header className="mb-10">
  <ReadingHistoryTracker
    articleId={article.id}
    articleTitle={article.title}
    articleSlug={article.id}
    articleCategory={article.category}
  />

  <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-300">
                {article.category}
              </span>

              {article.verified ? (
                <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                  <ShieldCheck size={14} />
                  Verified
                </span>
              ) : (
                <span className="text-xs text-amber-400">
                  Unverified Information
                </span>
              )}
            </div>

            <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
              {article.title}
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-400">
              {article.summary}
            </p>

            {article.publishedAt && (
              <div className="mt-6 flex items-center gap-2 text-sm text-gray-500">
                <CalendarDays size={16} />
                <time dateTime={article.publishedAt}>
                  {article.publishedAt}
                </time>
              </div>
            )}
                      <div className="mt-6">
              <FavouriteButton
                articleId={article.id}
                articleTitle={article.title}
                articleSlug={article.id}
                articleCategory={article.category}
              />
            </div>
          </header>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-9">
            <div className="mb-6 flex items-center gap-3">
              <Newspaper className="text-purple-400" size={22} />
              <h2 className="text-xl font-semibold">Article Details</h2>
            </div>

            <div className="whitespace-pre-line text-base leading-8 text-gray-300">
              {article.content || "No additional details are available yet."}
            </div>

            {article.category === "Rumours" && (
              <p className="mt-8 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm leading-6 text-amber-300">
                This information is not confirmed by Rockstar Games. Treat it
                as speculation until reliable official confirmation is available.
              </p>
            )}

            {article.source && (
              <a
                href={article.source}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-purple-400 transition hover:text-purple-300"
              >
                View Original Source
              </a>
            )}
          </div>
        </article>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}