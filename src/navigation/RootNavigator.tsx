import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { HomeScreen } from "@/features/home/screens/HomeScreen";
import { HistoryScreen } from "@/features/history/screens/HistoryScreen";
import { LogExerciseScreen } from "@/features/log-exercise/screens/LogExerciseScreen";
import { SettingsScreen } from "@/features/settings/screens/SettingsScreen";
import { colors } from "@/theme/colors";

export type RootStackParamList = {
  Tabs: undefined;
};

export type TabParamList = {
  Home: undefined;
  Log: undefined;
  History: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background.app,
    card: colors.background.elevated,
    primary: colors.brand.accent,
    text: colors.text.primary,
    border: colors.border.subtle
  }
};

function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.brand.accent,
        tabBarInactiveTintColor: colors.text.muted,
        tabBarStyle: {
          backgroundColor: colors.background.elevated,
          borderTopColor: colors.border.subtle,
          height: 76,
          paddingBottom: 10,
          paddingTop: 8
        },
        tabBarIcon: ({ color, size }) => {
          const iconMap: Record<keyof TabParamList, keyof typeof MaterialCommunityIcons.glyphMap> = {
            Home: "human-male",
            Log: "plus-circle-outline",
            History: "chart-timeline-variant",
            Settings: "cog-outline"
          };

          return <MaterialCommunityIcons color={color} name={iconMap[route.name]} size={size} />;
        }
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Log" component={LogExerciseScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Tabs" component={AppTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
