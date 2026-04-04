import { Pressable, Text, View } from "react-native";

import { muscles } from "@/core/taxonomy/muscles";
import { getGroupedMuscles, getRegionState } from "@/features/home/lib/selectors";
import { getStatusColor, getStatusLabel } from "@/features/home/lib/status";
import { useAppStore } from "@/store/useAppStore";
import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { Screen } from "@/ui/components/Screen";
import { SectionCard } from "@/ui/components/SectionCard";
import { BodyMap2D } from "@/ui/body-map-2d/BodyMap2D";

const backRegions = new Set(["rear_delts", "lats", "lower_back", "glutes", "hamstrings"]);

export function HomeScreen() {
  const selectedView = useAppStore((state) => state.selectedView);
  const selectedRegionId = useAppStore((state) => state.selectedRegionId);
  const muscleStates = useAppStore((state) => state.muscleStates);
  const setSelectedView = useAppStore((state) => state.setSelectedView);
  const selectRegion = useAppStore((state) => state.selectRegion);

  const selectedMuscles = muscles.filter((muscle) => muscle.surfaceRegionId === selectedRegionId);
  const groupedMuscles = getGroupedMuscles(muscleStates);
  const selectedState = getRegionState(selectedRegionId, muscleStates);

  return (
    <Screen scroll contentContainerStyle={{ paddingBottom: 110 }}>
      <View style={{ gap: spacing.sm }}>
        <Text style={{ color: colors.text.muted, fontSize: 12, fontWeight: "600", textTransform: "uppercase" }}>
          Recovery dashboard
        </Text>
        <Text style={{ color: colors.text.primary, fontSize: 28, fontWeight: "800" }}>
          Train what{"'"}s actually ready.
        </Text>
        <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
          V1 foundation build with local-first seeded state, launch 2D interaction, and a neutral 3D shell path.
        </Text>
      </View>

      <SectionCard title="Today" subtitle="Friday, April 3">
        <View
          style={{
            flexDirection: "row",
            backgroundColor: colors.background.elevated,
            borderRadius: 999,
            padding: spacing.xs
          }}
        >
          {(["front", "back"] as const).map((view) => {
            const active = selectedView === view;
            return (
              <Pressable
                key={view}
                onPress={() => setSelectedView(view)}
                style={{
                  flex: 1,
                  borderRadius: 999,
                  paddingVertical: spacing.sm,
                  backgroundColor: active ? colors.background.card : "transparent"
                }}
              >
                <Text
                  style={{
                    color: active ? colors.brand.accent : colors.text.muted,
                    textAlign: "center",
                    fontWeight: "700",
                    textTransform: "capitalize"
                  }}
                >
                  {view}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <BodyMap2D
          muscleStates={muscleStates}
          onSelectRegion={selectRegion}
          selectedRegionId={selectedRegionId}
          view={selectedView}
        />

        <View style={{ flexDirection: "row", gap: spacing.sm, flexWrap: "wrap" }}>
          {(["ready", "mostly_ready", "recovering", "rest"] as const).map((status) => (
            <View
              key={status}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: spacing.sm,
                backgroundColor: colors.background.elevated,
                borderRadius: 999,
                paddingHorizontal: spacing.md,
                paddingVertical: spacing.sm
              }}
            >
              <View
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: getStatusColor(status)
                }}
              />
              <Text style={{ color: colors.text.secondary, fontSize: 12 }}>{getStatusLabel(status)}</Text>
            </View>
          ))}
        </View>
      </SectionCard>

      <SectionCard
        title={selectedMuscles[0]?.commonName ?? "Region detail"}
        subtitle={selectedMuscles.map((muscle) => muscle.cscsName).join(" • ")}
      >
        <View style={{ gap: spacing.sm }}>
          <Text style={{ color: colors.text.secondary, fontSize: 12, textTransform: "uppercase", fontWeight: "700" }}>
            Recovery status
          </Text>
          <Text
            style={{
              color: selectedState ? getStatusColor(selectedState.statusState) : colors.text.primary,
              fontSize: 26,
              fontWeight: "800"
            }}
          >
            {selectedState?.recoveryPercent ?? 0}% recovered
          </Text>
          <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
            {selectedState ? getStatusLabel(selectedState.statusState) : "Unknown"} • Last trained {selectedState?.lastTrainedLabel ?? "N/A"}
          </Text>
        </View>

        <View
          style={{
            backgroundColor: colors.background.elevated,
            borderRadius: 18,
            padding: spacing.lg,
            gap: spacing.md
          }}
        >
          <Text style={{ color: colors.text.primary, fontWeight: "700" }}>Why this state?</Text>
          <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
            Current seed logic reflects the latest workout source, soreness input, and workload modifier. Detailed contributor history will be added in the next slice.
          </Text>
        </View>
      </SectionCard>

      <SectionCard title="Muscles" subtitle="Grouped launch taxonomy with seeded readiness states">
        <View style={{ gap: spacing.lg }}>
          {groupedMuscles.map((group) => (
            <View key={group.category} style={{ gap: spacing.sm }}>
              <Text style={{ color: colors.text.muted, fontSize: 12, fontWeight: "700", textTransform: "uppercase" }}>
                {group.category}
              </Text>
              {group.items.map((muscle) => (
                <Pressable
                  key={muscle.muscleId}
                  onPress={() => {
                    selectRegion(muscle.surfaceRegionId);
                    setSelectedView(backRegions.has(muscle.surfaceRegionId) ? "back" : "front");
                  }}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: spacing.md,
                    padding: spacing.md,
                    borderRadius: 16,
                    borderWidth: 1,
                    borderColor:
                      selectedRegionId === muscle.surfaceRegionId ? getStatusColor(muscle.state.statusState) : colors.border.subtle,
                    backgroundColor:
                      selectedRegionId === muscle.surfaceRegionId ? `${getStatusColor(muscle.state.statusState)}20` : colors.background.elevated
                  }}
                >
                  <View
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 999,
                      backgroundColor: getStatusColor(muscle.state.statusState)
                    }}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: colors.text.primary, fontWeight: "700" }}>{muscle.commonName}</Text>
                    <Text style={{ color: colors.text.secondary, fontSize: 12 }}>{muscle.cscsName}</Text>
                  </View>
                  <Text style={{ color: getStatusColor(muscle.state.statusState), fontSize: 12, fontWeight: "700" }}>
                    {getStatusLabel(muscle.state.statusState)}
                  </Text>
                </Pressable>
              ))}
            </View>
          ))}
        </View>
      </SectionCard>
    </Screen>
  );
}
