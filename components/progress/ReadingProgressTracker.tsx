"use client";

import { useEffect } from "react";

interface ReadingProgressTrackerProps {
  articleId: string;
  articleTitle: string;
  articleSlug: string;
  articleCategory: string;
}

export default function ReadingProgressTracker({
  articleId,
  articleTitle,
  articleSlug,
  articleCategory,
}: ReadingProgressTrackerProps) {
  useEffect(() => {
    const storageKey = "gta-vi-world-reading-progress";

    function updateProgress() {
      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        documentHeight > 0
          ? Math.min(
              100,
              Math.round((window.scrollY / documentHeight) * 100)
            )
          : 100;

      try {
        const saved = localStorage.getItem(storageKey);
        const progressList = saved ? JSON.parse(saved) : [];

        const existing = progressList.find(
          (item: { articleId: string }) => item.articleId === articleId
        );

        const updatedProgress = {
          articleId,
          articleTitle,
          articleSlug,
          articleCategory,
          progress: Math.max(existing?.progress || 0, progress),
          updatedAt: new Date().toISOString(),
        };

        const updatedList = [
          updatedProgress,
          ...progressList.filter(
            (item: { articleId: string }) => item.articleId !== articleId
          ),
        ].slice(0, 50);

        localStorage.setItem(storageKey, JSON.stringify(updatedList));
      } catch (error) {
        console.error("Reading progress could not be saved:", error);
      }
    }

    updateProgress();

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [articleId, articleTitle, articleSlug, articleCategory]);

  return null;
}