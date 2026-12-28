export type SpecificationStatus =
  | "verified"
  | "unverified"
  | "unknown";

export interface VehicleSpecifications {
  vehicleId: string;
  vehicleType: "car" | "motorcycle" | "boat" | "aircraft";

  topSpeed?: string;
  acceleration?: string;
  handling?: string;
  braking?: string;

  engine?: string;
  drivetrain?: string;
  transmission?: string;
  seatingCapacity?: number;

  specialFeatures?: string[];

  status: SpecificationStatus;
  sources: string[];
}

export const vehicleSpecifications: VehicleSpecifications[] = [];