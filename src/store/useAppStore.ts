import { create } from "zustand";

import { SurfaceRegionId, StatusState } from "@/core/taxonomy/types";

export type MuscleStateRecord = {
  muscleId: string;
  recoveryPercent: number;
  statusState: StatusState;
  soreness: number;
  workloadModifier: number;
  lastTrainedLabel: string;
  source: "log" | "manual";
};

type AppState = {
  selectedView: "front" | "back";
  selectedRegionId: SurfaceRegionId;
  muscleStates: Record<string, MuscleStateRecord>;
  setSelectedView: (view: "front" | "back") => void;
  selectRegion: (regionId: SurfaceRegionId) => void;
};

const seedStates: Record<string, MuscleStateRecord> = {
  pec_major_upper: {
    muscleId: "pec_major_upper",
    recoveryPercent: 82,
    statusState: "ready",
    soreness: 2,
    workloadModifier: 4,
    lastTrainedLabel: "3 days ago",
    source: "log"
  },
  delt_anterior: {
    muscleId: "delt_anterior",
    recoveryPercent: 69,
    statusState: "mostly_ready",
    soreness: 3,
    workloadModifier: 5,
    lastTrainedLabel: "2 days ago",
    source: "log"
  },
  rectus_abdominis: {
    muscleId: "rectus_abdominis",
    recoveryPercent: 91,
    statusState: "ready",
    soreness: 1,
    workloadModifier: 3,
    lastTrainedLabel: "4 days ago",
    source: "log"
  },
  quad_rectus: {
    muscleId: "quad_rectus",
    recoveryPercent: 28,
    statusState: "recovering",
    soreness: 6,
    workloadModifier: 8,
    lastTrainedLabel: "Yesterday",
    source: "log"
  },
  gastroc_medial: {
    muscleId: "gastroc_medial",
    recoveryPercent: 45,
    statusState: "recovering",
    soreness: 5,
    workloadModifier: 6,
    lastTrainedLabel: "Yesterday",
    source: "log"
  },
  delt_posterior: {
    muscleId: "delt_posterior",
    recoveryPercent: 84,
    statusState: "ready",
    soreness: 2,
    workloadModifier: 3,
    lastTrainedLabel: "3 days ago",
    source: "log"
  },
  lats: {
    muscleId: "lats",
    recoveryPercent: 17,
    statusState: "rest",
    soreness: 7,
    workloadModifier: 9,
    lastTrainedLabel: "Yesterday",
    source: "log"
  },
  erector_spinae: {
    muscleId: "erector_spinae",
    recoveryPercent: 41,
    statusState: "recovering",
    soreness: 5,
    workloadModifier: 7,
    lastTrainedLabel: "Yesterday",
    source: "manual"
  },
  glute_max: {
    muscleId: "glute_max",
    recoveryPercent: 20,
    statusState: "rest",
    soreness: 7,
    workloadModifier: 8,
    lastTrainedLabel: "Yesterday",
    source: "log"
  },
  hamstring_bf_long: {
    muscleId: "hamstring_bf_long",
    recoveryPercent: 72,
    statusState: "mostly_ready",
    soreness: 3,
    workloadModifier: 4,
    lastTrainedLabel: "2 days ago",
    source: "log"
  }
};

export const useAppStore = create<AppState>((set) => ({
  selectedView: "front",
  selectedRegionId: "quads",
  muscleStates: seedStates,
  setSelectedView: (view) => set({ selectedView: view }),
  selectRegion: (selectedRegionId) => set({ selectedRegionId })
}));
