"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { supabase } from "@/lib/supabase/client";

interface FavouriteButtonProps {
  articleId: string;
  articleTitle: string;
  articleSlug: string;
  articleCategory: string;
}

export default function FavouriteButton({
  articleId,
  articleTitle,
  articleSlug,
  articleCategory,
}: FavouriteButtonProps) {
  const router = useRouter();

  const [isFavourite, setIsFavourite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const checkFavourite = async () => {
      const { data: userData } = await supabase.auth.getUser();

      if (!active) return;

      if (!userData.user) {
        setLoading(false);
        return;
      }

      const { data, error: queryError } = await supabase
        .from("favourite_articles")
        .select("id")
        .eq("user_id", userData.user.id)
        .eq("article_id", articleId)
        .maybeSingle();

      if (!active) return;

      if (queryError) {
        setError("Could not load favourite status.");
      } else {
        setIsFavourite(Boolean(data));
      }

      setLoading(false);
    };

    checkFavourite();

    return () => {
      active = false;
    };
  }, [articleId]);

  const handleToggleFavourite = async () => {
    setError("");
    setSaving(true);

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError) throw userError;

      if (!userData.user) {
        router.push("/en/login");
        return;
      }

      if (isFavourite) {
        const { error: deleteError } = await supabase
          .from("favourite_articles")
          .delete()
          .eq("user_id", userData.user.id)
          .eq("article_id", articleId);

        if (deleteError) throw deleteError;

        setIsFavourite(false);
      } else {
        const { error: insertError } = await supabase
          .from("favourite_articles")
          .insert({
            user_id: userData.user.id,
            article_id: articleId,
            article_title: articleTitle,
            article_slug: articleSlug,
            article_category: articleCategory,
          });

        if (insertError) throw insertError;

        setIsFavourite(true);
      }
    } catch {
      setError("Could not update favourite. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleToggleFavourite}
        disabled={loading || saving}
        aria-pressed={isFavourite}
        aria-label={
          isFavourite ? "Remove from favourites" : "Add to favourites"
        }
        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:border-purple-500 hover:bg-purple-500/10 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Heart
          size={18}
          className={isFavourite ? "fill-pink-500 text-pink-500" : ""}
        />
        {loading
          ? "Loading..."
          : saving
            ? "Saving..."
            : isFavourite
              ? "Saved"
              : "Add to Favourites"}
      </button>

      {error && (
        <p role="alert" className="mt-2 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}