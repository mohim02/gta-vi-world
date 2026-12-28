
export type LocationCategory =
  | "city"
  | "landmark"
  | "lake"
  | "beach"
  | "countryside"
  | "airport"
  | "national-park"
  | "island"
  | "poi";

export interface GameLocation {
  id: string;
  name: string;
  category: LocationCategory;
  description: string;
  searchTerms: string[];
  position: {
    x: number;
    y: number;
  };
}

export const locations: GameLocation[] = [
  {
    id: "paleto-bay",
    name: "Paleto Bay",
    category: "city",
    description: "A coastal town in the Leonida map concept.",
    searchTerms: ["paleto", "bay", "town", "coastal town", "coast"],
    position: { x: 30, y: 10 },
  },
  {
    id: "port-gellhorn",
    name: "Port Gellhorn",
    category: "city",
    description: "A coastal city shown in the map concept.",
    searchTerms: ["port", "gellhorn", "harbor", "coastal city"],
    position: { x: 88, y: 17 },
  },
  {
    id: "mount-kalaga",
    name: "Mount Kalaga National Park",
    category: "national-park",
    description: "A mountainous national park shown on the map.",
    searchTerms: ["mount", "kalaga", "mountain", "park", "nature", "forest", "hiking"],
    position: { x: 24, y: 27 },
  },
  {
    id: "lake-leonida",
    name: "Lake Leonida",
    category: "lake",
    description: "A large lake in the center of the map concept.",
    searchTerms: ["lake", "leonida", "water", "fishing", "shore"],
    position: { x: 58, y: 26 },
  },
  {
    id: "sandy-shores",
    name: "Sandy Shores",
    category: "city",
    description: "A settlement shown near the center of the map.",
    searchTerms: ["sandy", "shores", "settlement", "desert", "town"],
    position: { x: 47, y: 44 },
  },
  {
    id: "vice-city",
    name: "Vice City",
    category: "city",
    description: "A major city shown on the eastern side of the map.",
    searchTerms: ["vice", "city", "urban", "downtown", "metropolitan", "nightlife"],
    position: { x: 77, y: 54 },
  },
  {
    id: "vice-beach",
    name: "Vice Beach",
    category: "beach",
    description: "A coastal beach area shown beside Vice City.",
    searchTerms: ["vice", "beach", "coast", "ocean", "sea", "shore"],
    position: { x: 97, y: 59 },
  },
  {
    id: "grassrivers-airfield",
    name: "Grassrivers Airfield",
    category: "airport",
    description: "An airfield shown in the western part of the map.",
    searchTerms: ["grassrivers", "airfield", "airport", "plane", "aviation", "flight"],
    position: { x: 31, y: 54 },
  },
  {
    id: "everglades-national-park",
    name: "Everglades National Park",
    category: "national-park",
    description: "A national park shown in the southern region.",
    searchTerms: ["everglades", "national", "park", "wildlife", "swamp", "nature", "wetlands"],
    position: { x: 19, y: 72 },
  },
  {
    id: "keys",
    name: "Keys",
    category: "island",
    description: "A chain of islands shown along the southern coast.",
    searchTerms: ["keys", "islands", "island", "archipelago", "coast"],
    position: { x: 30, y: 93 },
  },
  {
    id: "kalaga-summit",
    name: "Kalaga Summit",
    category: "landmark",
    description: "A fictional mountain viewpoint overlooking the Kalaga region.",
    searchTerms: ["kalaga", "summit", "mountain", "viewpoint", "peak"],
    position: { x: 17, y: 30 },
  },
  {
    id: "lake-leonida-lookout",
    name: "Lake Leonida Lookout",
    category: "landmark",
    description: "A fictional scenic lookout near the northern shore of Lake Leonida.",
    searchTerms: ["lake", "leonida", "lookout", "viewpoint", "scenic"],
    position: { x: 64, y: 22 },
  },
  {
    id: "vice-city-marina",
    name: "Vice City Marina",
    category: "landmark",
    description: "A fictional waterfront landmark in the Vice City area.",
    searchTerms: ["vice", "city", "marina", "harbor", "boats", "waterfront"],
    position: { x: 85, y: 62 },
  },
  {
    id: "keys-lighthouse",
    name: "Keys Lighthouse",
    category: "landmark",
    description: "A fictional lighthouse overlooking the southern island chain.",
    searchTerms: ["keys", "lighthouse", "island", "coast", "beacon"],
    position: { x: 38, y: 90 },
  },
  {
    id: "everglades-boardwalk",
    name: "Everglades Boardwalk",
    category: "landmark",
    description: "A fictional nature walkway in the Everglades region.",
    searchTerms: ["everglades", "boardwalk", "walkway", "swamp", "nature"],
    position: { x: 25, y: 67 },
  },
  {
    id: "vice-beach-sands",
    name: "Vice Beach Sands",
    category: "beach",
    description: "A fictional sandy shoreline along the Vice Beach coast.",
    searchTerms: ["vice", "beach", "sands", "shoreline", "sand", "coast"],
    position: { x: 94, y: 66 },
  },
  {
    id: "keys-sunset-beach",
    name: "Keys Sunset Beach",
    category: "beach",
    description: "A fictional beach on the southern island chain.",
    searchTerms: ["keys", "sunset", "beach", "island", "shore"],
    position: { x: 43, y: 94 },
  },
  {
    id: "lake-leonida-shore",
    name: "Lake Leonida Shore",
    category: "beach",
    description: "A fictional sandy lakeside area near Lake Leonida.",
    searchTerms: ["lake", "leonida", "shore", "beach", "sand"],
    position: { x: 68, y: 30 },
  },
  {
    id: "grassrivers-countryside",
    name: "Grassrivers Countryside",
    category: "countryside",
    description: "A fictional rural landscape with open fields near Grassrivers.",
    searchTerms: ["grassrivers", "countryside", "rural", "fields", "farmland"],
    position: { x: 36, y: 47 },
  },
    // Step 083 - Fictional buildings and points of interest
  {
    id: "vice-city-police-station",
    name: "Vice City Police Station",
    category: "poi",
    description: "A fictional police station concept in the Vice City area.",
    searchTerms: ["vice", "city", "police", "station", "law", "building"],
    position: { x: 79, y: 57 },
  },
  {
    id: "port-gellhorn-docks",
    name: "Port Gellhorn Docks",
    category: "poi",
    description: "A fictional dockside point of interest near Port Gellhorn.",
    searchTerms: ["port", "gellhorn", "docks", "dock", "harbor", "shipping"],
    position: { x: 84, y: 20 },
  },
  {
    id: "sandy-shores-gas-station",
    name: "Sandy Shores Gas Station",
    category: "poi",
    description: "A fictional roadside gas station near Sandy Shores.",
    searchTerms: ["sandy", "shores", "gas", "station", "fuel", "petrol"],
    position: { x: 50, y: 46 },
  },
  {
    id: "leonida-observatory",
    name: "Leonida Observatory",
    category: "poi",
    description: "A fictional observatory concept overlooking Lake Leonida.",
    searchTerms: ["leonida", "observatory", "science", "telescope", "building"],
    position: { x: 62, y: 19 },
  },
  {
    id: "keys-ferry-terminal",
    name: "Keys Ferry Terminal",
    category: "poi",
    description: "A fictional ferry terminal serving the southern Keys island chain.",
    searchTerms: ["keys", "ferry", "terminal", "boat", "port", "transport"],
    position: { x: 35, y: 91 },
  },
  {
    id: "kalaga-woodlands",
    name: "Kalaga Woodlands",
    category: "countryside",
    description: "A fictional woodland area around the Kalaga region.",
    searchTerms: ["kalaga", "woodlands", "forest", "trees", "countryside", "nature"],
    position: { x: 13, y: 39 },
  },
];
