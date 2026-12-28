import { supabase } from "@/lib/supabase/client";
import type { FavouriteArticleInput } from "@/data/favourites/favourites";

const TABLE_NAME = "favourite_articles";

export async function getFavouriteArticles() {
  const { data: userData, error: userError } =
    await supabase.auth.getUser();

  if (userError) throw userError;
  if (!userData.user) throw new Error("Please sign in first.");

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select("*")
    .eq("user_id", userData.user.id)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

export async function addFavouriteArticle(
  article: Omit<FavouriteArticleInput, "userId">
) {
  const { data: userData, error: userError } =
    await supabase.auth.getUser();

  if (userError) throw userError;
  if (!userData.user) throw new Error("Please sign in first.");

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .insert({
      user_id: userData.user.id,
      article_id: article.articleId,
      article_title: article.articleTitle,
      article_slug: article.articleSlug,
      article_category: article.articleCategory,
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function removeFavouriteArticle(articleId: string) {
  const { data: userData, error: userError } =
    await supabase.auth.getUser();

  if (userError) throw userError;
  if (!userData.user) throw new Error("Please sign in first.");

  const { error } = await supabase
    .from(TABLE_NAME)
    .delete()
    .eq("user_id", userData.user.id)
    .eq("article_id", articleId);

  if (error) throw error;
}