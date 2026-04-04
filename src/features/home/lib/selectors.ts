import { muscles } from "@/core/taxonomy/muscles";
import { surfaceRegions } from "@/core/taxonomy/surfaceRegions";
import { SurfaceRegionId } from "@/core/taxonomy/types";
import { MuscleStateRecord } from "@/store/useAppStore";

const severityOrder = {
  ready: 0,
  mostly_ready: 1,
  recovering: 2,
  rest: 3
} as const;

export function getRegionState(regionId: SurfaceRegionId, muscleStates: Record<string, MuscleStateRecord>) {
  const region = surfaceRegions.find((entry) => entry.id === regionId);

  if (!region) {
    return undefined;
  }

  const states = region.muscleIds.map((muscleId) => muscleStates[muscleId]).filter(Boolean);

  if (states.length === 0) {
    return undefined;
  }

  return states.reduce((worst, current) =>
    severityOrder[current.statusState] > severityOrder[worst.statusState] ? current : worst
  );
}

export function getGroupedMuscles(muscleStates: Record<string, MuscleStateRecord>) {
  const grouped = new Map<string, ((typeof muscles)[number] & { state: MuscleStateRecord })[]>();

  muscles.forEach((muscle) => {
    const state = muscleStates[muscle.muscleId];
    if (!state) {
      return;
    }

    const bucket = grouped.get(muscle.category) ?? [];
    bucket.push({ ...muscle, state });
    grouped.set(muscle.category, bucket);
  });

  return Array.from(grouped.entries()).map(([category, items]) => ({
    category,
    items
  }));
}
