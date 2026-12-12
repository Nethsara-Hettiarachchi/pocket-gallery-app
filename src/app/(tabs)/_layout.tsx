// src/app/(tabs)/_layout.tsx


import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getAppTheme } from "../../constants/theme";
import { useAppSettings } from "../../hooks/useAppSettings";

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const { settings } = useAppSettings();
  const activeTheme = getAppTheme(settings.highContrast);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: activeTheme.colors.primary,
        tabBarInactiveTintColor: activeTheme.colors.secondaryText,
        tabBarStyle: {
          height: 65 + insets.bottom,
          paddingBottom: Math.max(insets.bottom, 8),
          paddingTop: 8,
          backgroundColor: activeTheme.colors.background,
          borderTopColor: activeTheme.colors.border,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Explore",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" color={String(color)} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="saved"
        options={{
          title: "My Gallery",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bookmark" color={String(color)} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" color={String(color)} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}

