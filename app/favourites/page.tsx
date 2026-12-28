"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Trash2 } from "lucide-react";
import { supabase } from "@/lib/supabase/client";

interface Favourite {
  id: string;
  article_id: string;
  article_title: string;
  article_slug: string;
  article_category: string;
  created_at: string;
}

export default function FavouritesPage() {
  const router = useRouter();

  const [favourites, setFavourites] = useState<Favourite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadFavourites = useCallback(async () => {
    const { data: userData, error: userError } =
      await supabase.auth.getUser();

    if (userError || !userData.user) {
      router.replace("/en/login");
      return;
    }

    const { data, error: queryError } = await supabase
      .from("favourite_articles")
      .select("*")
      .eq("user_id", userData.user.id)
      .order("created_at", { ascending: false });

    if (queryError) {
  console.error("Favourite loading error:", queryError);
  setError(queryError.message);
} else {
      setFavourites((data || []) as Favourite[]);
    }

    setLoading(false);
  }, [router]);

  useEffect(() => {
    loadFavourites();
  }, [loadFavourites]);

  const handleRemove = async (articleId: string) => {
    setError("");

    const { data: userData, error: userError } =
      await supabase.auth.getUser();

    if (userError || !userData.user) {
      router.replace("/en/login");
      return;
    }

    const { error: deleteError } = await supabase
      .from("favourite_articles")
      .delete()
      .eq("user_id", userData.user.id)
      .eq("article_id", articleId);

    if (deleteError) {
      setError("Could not remove this favourite.");
      return;
    }

    setFavourites((current) =>
      current.filter((item) => item.article_id !== articleId)
    );
  };

  return (
    <main className="min-h-screen ambient-background px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <Link href="/en/" className="text-sm text-purple-400 hover:text-purple-300">
          ← Back to Home
        </Link>

        <div className="mb-8 mt-8">
          <div className="mb-3 flex items-center gap-3">
            <Heart className="text-pink-500" size={28} />
<h1 className="text-3xl font-bold text-[var(--foreground)]">
              Favourite Articles
            </h1>
          </div>

          <p className="text-sm text-slate-400">
            Your saved articles, all in one place.
          </p>
        </div>

        {loading ? (
          <p className="text-slate-400">Loading your favourites...</p>
        ) : error ? (
          <p role="alert" className="text-sm text-red-400">{error}</p>
        ) : favourites.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center">
            <Heart className="mx-auto mb-4 text-slate-500" size={36} />
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              No favourites yet
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Save articles you like and they will appear here.
            </p>
            <Link
              href="/en/news"
              className="mt-6 inline-flex rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-500"
            >
              Explore News
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {favourites.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="text-xs font-medium uppercase tracking-wide text-purple-400">
                    {article.article_category}
                  </span>

                  <h2 className="mt-2 text-lg font-semibold text-white">
                    {article.article_title}
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    Saved {new Date(article.created_at).toLocaleDateString()}
                  </p>

                  <Link
                    href={`/en/news/${article.article_slug}`}
                    className="mt-3 inline-block text-sm text-sky-400 hover:text-sky-300"
                  >
                    Read Article →
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemove(article.article_id)}
                  aria-label={`Remove ${article.article_title} from favourites`}
                  className="inline-flex items-center gap-2 self-start rounded-xl border border-red-500/30 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10 sm:self-center"
                >
                  <Trash2 size={16} />
                  Remove
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}