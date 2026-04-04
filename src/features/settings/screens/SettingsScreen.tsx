import { Text, View } from "react-native";

import { Screen } from "@/ui/components/Screen";
import { SectionCard } from "@/ui/components/SectionCard";
import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

export function SettingsScreen() {
  return (
    <Screen scroll contentContainerStyle={{ paddingBottom: 110 }}>
      <View style={{ gap: spacing.sm }}>
        <Text style={{ color: colors.text.muted, fontSize: 12, fontWeight: "700", textTransform: "uppercase" }}>
          Settings
        </Text>
        <Text style={{ color: colors.text.primary, fontSize: 28, fontWeight: "800" }}>Profile and defaults scaffold.</Text>
      </View>
      <SectionCard title="Launch settings" subtitle="Profile, recovery defaults, export, and reset will live here">
        <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
          This screen is staged for profile editing, local export, and reset flows once repositories and persistence land.
        </Text>
      </SectionCard>
    </Screen>
  );
}
