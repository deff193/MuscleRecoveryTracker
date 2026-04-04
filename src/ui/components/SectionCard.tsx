import { ReactNode } from "react";
import { Text, View } from "react-native";

import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";

type SectionCardProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function SectionCard({ title, subtitle, children }: SectionCardProps) {
  return (
    <View
      style={{
        backgroundColor: colors.background.panel,
        borderRadius: 24,
        padding: spacing.xl,
        borderWidth: 1,
        borderColor: colors.border.subtle,
        gap: spacing.lg
      }}
    >
      <View style={{ gap: spacing.sm }}>
        <Text style={{ color: colors.text.primary, fontSize: 18, fontWeight: "700" }}>{title}</Text>
        {subtitle ? <Text style={{ color: colors.text.secondary, fontSize: 13 }}>{subtitle}</Text> : null}
      </View>
      {children}
    </View>
  );
}
