import { Text, View } from "react-native";

import { Screen } from "@/ui/components/Screen";
import { SectionCard } from "@/ui/components/SectionCard";
import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

export function HistoryScreen() {
  return (
    <Screen scroll contentContainerStyle={{ paddingBottom: 110 }}>
      <View style={{ gap: spacing.sm }}>
        <Text style={{ color: colors.text.muted, fontSize: 12, fontWeight: "700", textTransform: "uppercase" }}>
          History
        </Text>
        <Text style={{ color: colors.text.primary, fontSize: 28, fontWeight: "800" }}>Audit trail placeholder.</Text>
      </View>
      <SectionCard title="Upcoming" subtitle="History will combine workout logs and manual adjustments">
        <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
          The next implementation slice will persist workout entries, expose filters, and power the{" "}
          {'"'}Why this state?{'"'} explanation from the same history source.
        </Text>
      </SectionCard>
    </Screen>
  );
}
