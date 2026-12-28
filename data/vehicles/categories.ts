export type VehicleType =
  | "car"
  | "motorcycle"
  | "boat"
  | "aircraft";

export interface VehicleCategory {
  id: string;
  name: string;
  vehicleType: VehicleType;
  description: string;
}

export const vehicleCategories: VehicleCategory[] = [
  // Cars
  {
    id: "sedan",
    name: "Sedan",
    vehicleType: "car",
    description: "Standard passenger cars with comfortable interiors.",
  },
  {
    id: "sports",
    name: "Sports Cars",
    vehicleType: "car",
    description: "Sport-oriented cars designed for performance.",
  },
  {
    id: "supercar",
    name: "Supercars",
    vehicleType: "car",
    description: "High-performance exotic vehicles.",
  },
  {
    id: "muscle",
    name: "Muscle Cars",
    vehicleType: "car",
    description: "Power-focused performance cars.",
  },
  {
    id: "suv",
    name: "SUVs",
    vehicleType: "car",
    description: "Sport utility vehicles.",
  },
  {
    id: "off-road",
    name: "Off-Road",
    vehicleType: "car",
    description: "Vehicles designed for rough terrain.",
  },
  {
    id: "classic",
    name: "Classic Cars",
    vehicleType: "car",
    description: "Classic and vintage-style vehicles.",
  },

  // Motorcycles
  {
    id: "sport",
    name: "Sport Motorcycles",
    vehicleType: "motorcycle",
    description: "Performance-focused motorcycles.",
  },
  {
    id: "cruiser",
    name: "Cruisers",
    vehicleType: "motorcycle",
    description: "Relaxed riding-style motorcycles.",
  },
  {
    id: "dirt",
    name: "Dirt Bikes",
    vehicleType: "motorcycle",
    description: "Motorcycles designed for off-road riding.",
  },
  {
    id: "touring",
    name: "Touring",
    vehicleType: "motorcycle",
    description: "Motorcycles designed for longer journeys.",
  },
  {
    id: "scooter",
    name: "Scooters",
    vehicleType: "motorcycle",
    description: "Compact urban two-wheelers.",
  },

  // Boats
  {
    id: "speedboat",
    name: "Speedboats",
    vehicleType: "boat",
    description: "Fast motor-powered watercraft.",
  },
  {
    id: "yacht",
    name: "Yachts",
    vehicleType: "boat",
    description: "Luxury recreational boats.",
  },
  {
    id: "fishing",
    name: "Fishing Boats",
    vehicleType: "boat",
    description: "Boats intended for fishing activities.",
  },
  {
    id: "sailboat",
    name: "Sailboats",
    vehicleType: "boat",
    description: "Wind-powered recreational boats.",
  },
  {
    id: "personal-watercraft",
    name: "Personal Watercraft",
    vehicleType: "boat",
    description: "Compact personal water vehicles.",
  },

  // Aircraft
  {
    id: "helicopter",
    name: "Helicopters",
    vehicleType: "aircraft",
    description: "Rotor-powered aircraft.",
  },
  {
    id: "plane",
    name: "Airplanes",
    vehicleType: "aircraft",
    description: "Fixed-wing aircraft.",
  },
  {
    id: "jet",
    name: "Jets",
    vehicleType: "aircraft",
    description: "Jet-powered aircraft.",
  },
  {
    id: "propeller",
    name: "Propeller Aircraft",
    vehicleType: "aircraft",
    description: "Propeller-driven aircraft.",
  },
];