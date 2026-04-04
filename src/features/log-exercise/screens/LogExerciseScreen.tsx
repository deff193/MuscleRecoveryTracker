import { Text, TextInput, View } from "react-native";

import { Screen } from "@/ui/components/Screen";
import { SectionCard } from "@/ui/components/SectionCard";
import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

const inputStyle = {
  backgroundColor: colors.background.elevated,
  color: colors.text.primary,
  borderRadius: 16,
  borderWidth: 1,
  borderColor: colors.border.subtle,
  paddingHorizontal: spacing.lg,
  paddingVertical: spacing.md
} as const;

export function LogExerciseScreen() {
  return (
    <Screen scroll contentContainerStyle={{ paddingBottom: 110 }}>
      <View style={{ gap: spacing.sm }}>
        <Text style={{ color: colors.text.muted, fontSize: 12, fontWeight: "700", textTransform: "uppercase" }}>
          Log exercise
        </Text>
        <Text style={{ color: colors.text.primary, fontSize: 28, fontWeight: "800" }}>Fast local-first input.</Text>
        <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
          This screen is scaffolded for the upcoming resolution pipeline: custom mapping, library hit, then AI fallback.
        </Text>
      </View>

      <SectionCard title="Workout input" subtitle="First implementation slice for MRT-024">
        <View style={{ gap: spacing.md }}>
          <TextInput placeholder="Exercise name" placeholderTextColor={colors.text.muted} style={inputStyle} />
          <TextInput keyboardType="number-pad" placeholder="Sets" placeholderTextColor={colors.text.muted} style={inputStyle} />
          <TextInput keyboardType="number-pad" placeholder="Reps" placeholderTextColor={colors.text.muted} style={inputStyle} />
          <TextInput placeholder="Intensity: low / moderate / high" placeholderTextColor={colors.text.muted} style={inputStyle} />
          <TextInput placeholder="Optional load" placeholderTextColor={colors.text.muted} style={inputStyle} />
          <TextInput
            multiline
            numberOfLines={4}
            placeholder="Optional notes"
            placeholderTextColor={colors.text.muted}
            style={[inputStyle, { minHeight: 96, textAlignVertical: "top" }]}
          />
        </View>
      </SectionCard>
    </Screen>
  );
}
