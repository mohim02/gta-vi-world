
import { characters } from "@/data/characters/characters";
import { locations } from "@/data/locations/locations";

export type SearchResult = {
  id: string;
  title: string;
  description: string;
  category: string;
  href: string;
  type: "character" | "location";
};

export type SearchFilter = "all" | "character" | "location";

export function globalSearch(
  query: string,
  filter: SearchFilter = "all",
): SearchResult[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) return [];

  const characterResults: SearchResult[] =
    filter === "all" || filter === "character"
      ? characters
          .filter((character) => {
            const searchableText = [
              character.name,
              character.role,
              character.category,
              character.introduction,
              character.biography,
              ...character.connections.map((connection) => connection.name),
            ]
              .join(" ")
              .toLowerCase();

            return searchableText.includes(normalizedQuery);
          })
          .map((character) => ({
            id: character.slug,
            title: character.name,
            description: character.introduction,
            category: character.category,
            href: `/characters/${character.slug}`,
            type: "character",
          }))
      : [];

  const locationResults: SearchResult[] =
    filter === "all" || filter === "location"
      ? locations
          .filter((location) => {
            const searchableText = [
              location.name,
              location.category,
              location.description,
              ...location.searchTerms,
            ]
              .join(" ")
              .toLowerCase();

            return searchableText.includes(normalizedQuery);
          })
          .map((location) => ({
            id: location.id,
            title: location.name,
            description: location.description,
            category: location.category,
            href: `/map/${location.id}`,
            type: "location",
          }))
      : [];

  return [...characterResults, ...locationResults];
}
