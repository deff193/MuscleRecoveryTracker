import { getGroupedMuscles, getRegionState } from "@/features/home/lib/selectors";
import { useAppStore } from "@/store/useAppStore";

describe("home selectors", () => {
  it("returns the worst state for a region", () => {
    const state = useAppStore.getState().muscleStates;
    expect(getRegionState("lats", state)?.statusState).toBe("rest");
  });

  it("groups muscles by category", () => {
    const groups = getGroupedMuscles(useAppStore.getState().muscleStates);
    expect(groups.some((group) => group.category === "Back")).toBe(true);
  });
});
