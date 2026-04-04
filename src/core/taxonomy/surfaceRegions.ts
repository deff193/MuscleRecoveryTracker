import { SurfaceRegionDefinition } from "@/core/taxonomy/types";

export const surfaceRegions: SurfaceRegionDefinition[] = [
  { id: "chest_upper", label: "Upper Chest", view: "front", muscleIds: ["pec_major_upper"] },
  { id: "front_delts", label: "Front Delts", view: "front", muscleIds: ["delt_anterior"] },
  { id: "abs", label: "Abs", view: "front", muscleIds: ["rectus_abdominis"] },
  { id: "quads", label: "Quads", view: "front", muscleIds: ["quad_rectus"] },
  { id: "calves", label: "Calves", view: "front", muscleIds: ["gastroc_medial"] },
  { id: "rear_delts", label: "Rear Delts", view: "back", muscleIds: ["delt_posterior"] },
  { id: "lats", label: "Lats", view: "back", muscleIds: ["lats"] },
  { id: "lower_back", label: "Lower Back", view: "back", muscleIds: ["erector_spinae"] },
  { id: "glutes", label: "Glutes", view: "back", muscleIds: ["glute_max"] },
  { id: "hamstrings", label: "Hamstrings", view: "back", muscleIds: ["hamstring_bf_long"] }
];
