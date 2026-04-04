import { MuscleDefinition } from "@/core/taxonomy/types";

export const muscles: MuscleDefinition[] = [
  {
    muscleId: "pec_major_upper",
    cscsName: "Pectoralis Major (Clavicular)",
    commonName: "Upper Chest",
    category: "Chest",
    surfaceRegionId: "chest_upper"
  },
  {
    muscleId: "delt_anterior",
    cscsName: "Anterior Deltoid",
    commonName: "Front Delt",
    category: "Shoulders",
    surfaceRegionId: "front_delts"
  },
  {
    muscleId: "rectus_abdominis",
    cscsName: "Rectus Abdominis",
    commonName: "Abs",
    category: "Core",
    surfaceRegionId: "abs"
  },
  {
    muscleId: "quad_rectus",
    cscsName: "Rectus Femoris",
    commonName: "Quads",
    category: "Legs",
    surfaceRegionId: "quads"
  },
  {
    muscleId: "gastroc_medial",
    cscsName: "Gastrocnemius (Medial)",
    commonName: "Calves",
    category: "Legs",
    surfaceRegionId: "calves"
  },
  {
    muscleId: "delt_posterior",
    cscsName: "Posterior Deltoid",
    commonName: "Rear Delt",
    category: "Shoulders",
    surfaceRegionId: "rear_delts"
  },
  {
    muscleId: "lats",
    cscsName: "Latissimus Dorsi",
    commonName: "Lats",
    category: "Back",
    surfaceRegionId: "lats"
  },
  {
    muscleId: "erector_spinae",
    cscsName: "Erector Spinae",
    commonName: "Lower Back",
    category: "Back",
    surfaceRegionId: "lower_back"
  },
  {
    muscleId: "glute_max",
    cscsName: "Gluteus Maximus",
    commonName: "Glutes",
    category: "Hips / Glutes",
    surfaceRegionId: "glutes"
  },
  {
    muscleId: "hamstring_bf_long",
    cscsName: "Biceps Femoris (Long Head)",
    commonName: "Hamstrings",
    category: "Legs",
    surfaceRegionId: "hamstrings"
  }
];
