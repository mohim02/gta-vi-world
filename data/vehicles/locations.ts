export type VehicleLocationType =
  | "city"
  | "road"
  | "off-road"
  | "water"
  | "airport"
  | "unknown";

export interface VehicleLocation {
  id: string;
  vehicleId: string;
  vehicleType: "car" | "motorcycle" | "boat" | "aircraft";
  locationName: string;
  locationType: VehicleLocationType;
  description: string;
  verified: boolean;
  sources: string[];
}

export const vehicleLocations: VehicleLocation[] = [];