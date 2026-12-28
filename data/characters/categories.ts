
export interface CharacterCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export const characterCategories: CharacterCategory[] = [
  {
    id: "protagonists",
    name: "Main Protagonists",
    slug: "protagonists",
    description:
      "Discover the main playable characters and their backgrounds.",
    icon: "users",
  },
  {
    id: "supporting",
    name: "Supporting Characters",
    slug: "supporting",
    description:
      "Explore characters who play important supporting roles.",
    icon: "user-round",
  },
  {
    id: "antagonists",
    name: "Antagonists",
    slug: "antagonists",
    description:
      "Learn about the characters who create conflict in the story.",
    icon: "swords",
  },
  {
    id: "returning",
    name: "Returning Characters",
    slug: "returning",
    description:
      "Explore characters connected to previous GTA games.",
    icon: "history",
  },
  {
    id: "other",
    name: "Other Characters",
    slug: "other",
    description:
      "Discover other known and officially revealed characters.",
    icon: "users-round",
  },
];
