// src/app/_layout.tsx


import { Stack } from "expo-router";
import { AppSettingsProvider } from "../hooks/useAppSettings";

export default function RootLayout() {
  return (
    <AppSettingsProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="artwork/[id]" />
      </Stack>
    </AppSettingsProvider>
  );
}
