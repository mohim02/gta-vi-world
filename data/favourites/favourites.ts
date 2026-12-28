export interface FavouriteArticle {
  id: string;
  userId: string;
  articleId: string;
  articleTitle: string;
  articleSlug: string;
  articleCategory: string;
  createdAt: string;
}

export type FavouriteArticleInput = Omit<
  FavouriteArticle,
  "id" | "createdAt"
>;