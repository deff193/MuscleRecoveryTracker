import { ReactNode } from "react";
import { SafeAreaView, ScrollView, ViewStyle } from "react-native";

import { colors } from "@/theme/colors";

type ScreenProps = {
  children: ReactNode;
  scroll?: boolean;
  contentContainerStyle?: ViewStyle;
};

export function Screen({ children, scroll = false, contentContainerStyle }: ScreenProps) {
  if (scroll) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.app }}>
        <ScrollView
          contentContainerStyle={[
            {
              padding: 16,
              gap: 16
            },
            contentContainerStyle
          ]}
          style={{ flex: 1 }}
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.app, padding: 16 }}>
      {children}
    </SafeAreaView>
  );
}
