// src/app/_layout.tsx


import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AppSettingsProvider } from "../hooks/useAppSettings";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppSettingsProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="artwork/[id]" />
        </Stack>
      </AppSettingsProvider>
    </SafeAreaProvider>
  );
}