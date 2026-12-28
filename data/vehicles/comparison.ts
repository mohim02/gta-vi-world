export interface VehicleComparison {
  id: string;
  title: string;
  vehicleIds: string[];

  comparisonFields: {
    label: string;
    field:
      | "topSpeed"
      | "acceleration"
      | "handling"
      | "braking"
      | "engine"
      | "drivetrain"
      | "transmission"
      | "seatingCapacity";
  }[];

  verified: boolean;
  sources: string[];
}

export const vehicleComparisons: VehicleComparison[] = [];