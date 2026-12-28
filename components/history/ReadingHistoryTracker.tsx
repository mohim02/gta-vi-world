"use client";

import { useEffect } from "react";

interface ReadingHistoryTrackerProps {
  articleId: string;
  articleTitle: string;
  articleSlug: string;
  articleCategory: string;
}

export default function ReadingHistoryTracker({
  articleId,
  articleTitle,
  articleSlug,
  articleCategory,
}: ReadingHistoryTrackerProps) {
  useEffect(() => {
    const storageKey = "gta-vi-world-reading-history";

    try {
      const saved = localStorage.getItem(storageKey);
      const history = saved ? JSON.parse(saved) : [];

      const updatedHistory = [
        {
          articleId,
          articleTitle,
          articleSlug,
          articleCategory,
          readAt: new Date().toISOString(),
        },
        ...history.filter(
          (item: { articleId: string }) => item.articleId !== articleId
        ),
      ].slice(0, 50);

      localStorage.setItem(storageKey, JSON.stringify(updatedHistory));
    } catch (error) {
      console.error("Reading history could not be saved:", error);
    }
  }, [articleId, articleTitle, articleSlug, articleCategory]);

  return null;
}