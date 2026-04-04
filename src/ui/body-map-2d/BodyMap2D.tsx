import { Pressable, Text, View } from "react-native";

import { surfaceRegions } from "@/core/taxonomy/surfaceRegions";
import { SurfaceRegionId } from "@/core/taxonomy/types";
import { getRegionState } from "@/features/home/lib/selectors";
import { getStatusColor } from "@/features/home/lib/status";
import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { MuscleStateRecord } from "@/store/useAppStore";

type BodyMap2DProps = {
  selectedRegionId: SurfaceRegionId;
  view: "front" | "back";
  muscleStates: Record<string, MuscleStateRecord>;
  onSelectRegion: (regionId: SurfaceRegionId) => void;
};

export function BodyMap2D({ selectedRegionId, view, muscleStates, onSelectRegion }: BodyMap2DProps) {
  const regions = surfaceRegions.filter((region) => region.view === view);

  return (
    <View
      style={{
        backgroundColor: colors.background.panel,
        borderRadius: 28,
        padding: spacing.xl,
        borderWidth: 1,
        borderColor: colors.border.subtle,
        gap: spacing.lg
      }}
    >
      <View style={{ alignItems: "center", justifyContent: "center" }}>
        <View
          style={{
            width: 148,
            height: 320,
            borderRadius: 80,
            backgroundColor: colors.background.card,
            borderWidth: 1,
            borderColor: colors.border.strong,
            paddingVertical: spacing.lg,
            justifyContent: "space-between"
          }}
        >
          {regions.map((region) => {
            const state = getRegionState(region.id, muscleStates);
            const isSelected = selectedRegionId === region.id;
            const tint = state ? getStatusColor(state.statusState) : colors.text.muted;

            return (
              <Pressable
                accessibilityRole="button"
                key={region.id}
                onPress={() => onSelectRegion(region.id)}
                style={{
                  marginHorizontal: spacing.lg,
                  minHeight: 28,
                  borderRadius: 999,
                  borderWidth: 1,
                  borderColor: isSelected ? tint : colors.border.subtle,
                  backgroundColor: isSelected ? `${tint}25` : colors.background.elevated,
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <Text
                  style={{
                    color: colors.text.primary,
                    fontSize: 12,
                    fontWeight: isSelected ? "700" : "600"
                  }}
                >
                  {region.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
      <Text style={{ color: colors.text.muted, fontSize: 12, textAlign: "center" }}>
        V1 uses interactive 2D regions first. The neutral 3D shell will layer in without changing the recovery model.
      </Text>
    </View>
  );
}
