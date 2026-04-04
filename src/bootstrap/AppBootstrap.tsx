import { ActivityIndicator, View } from "react-native";

import { RootNavigator } from "@/navigation/RootNavigator";
import { useHydrateApp } from "@/store/useHydrateApp";
import { colors } from "@/theme/colors";

export function AppBootstrap() {
  const hydrated = useHydrateApp();

  if (!hydrated) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: colors.background.app
        }}
      >
        <ActivityIndicator color={colors.feedback.ready} size="large" />
      </View>
    );
  }

  return <RootNavigator />;
}
