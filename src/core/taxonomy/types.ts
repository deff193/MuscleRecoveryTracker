export type StatusState = "ready" | "mostly_ready" | "recovering" | "rest";

export type MuscleCategory =
  | "Chest"
  | "Shoulders"
  | "Arms"
  | "Back"
  | "Core"
  | "Hips / Glutes"
  | "Legs";

export type SurfaceRegionId =
  | "chest_upper"
  | "front_delts"
  | "abs"
  | "quads"
  | "calves"
  | "rear_delts"
  | "lats"
  | "lower_back"
  | "glutes"
  | "hamstrings";

export type MuscleDefinition = {
  muscleId: string;
  cscsName: string;
  commonName: string;
  category: MuscleCategory;
  surfaceRegionId: SurfaceRegionId;
};

export type SurfaceRegionDefinition = {
  id: SurfaceRegionId;
  label: string;
  view: "front" | "back";
  muscleIds: string[];
};
