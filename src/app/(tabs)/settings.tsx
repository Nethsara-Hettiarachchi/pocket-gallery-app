// src/app/(tabs)/settings.tsx


import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Switch,
    Text,
    View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { getAppTheme, theme } from "../../constants/theme";
import { useAppSettings } from "../../hooks/useAppSettings";

export default function SettingsScreen() {
  const { settings, loading, updateSetting } = useAppSettings();
  const activeTheme = getAppTheme(settings.highContrast);
    const isLarge = settings.textSize === "large";
    const styles = createStyles(activeTheme, isLarge);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={activeTheme.colors.primary} />
        <Text style={styles.description}>Loading settings...</Text>
      </View>
    );
  }

  return (
  <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <Text
        style={styles.heading}
        accessibilityRole="header"
        >
        Settings
        </Text>

      <Text style={styles.subtitle}>
        Customize your Pocket Gallery experience.
      </Text>

      {/* High Contrast */}
      <View style={styles.section}>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingTitle}>High Contrast</Text>
            <Text style={styles.description}>
              Improve the visibility of text and interface elements.
            </Text>
          </View>

          <Switch
            value={settings.highContrast}
            onValueChange={(value) =>
                updateSetting("highContrast", value)
            }
            trackColor={{
                false: activeTheme.colors.border,
                true: activeTheme.colors.primary,
            }}
            thumbColor="#FFFFFF"
            accessibilityRole="switch"
            accessibilityLabel="High Contrast"
            accessibilityHint="Turns high contrast colours on or off."
          />
        </View>
      </View>

      {/* Data Saver */}
      <View style={styles.section}>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingTitle}>Data Saver</Text>
            <Text style={styles.description}>
              Reduce image data usage when browsing artworks.
            </Text>
          </View>

          <Switch
            
            value={settings.dataSaver}
            onValueChange={(value) =>
                updateSetting("dataSaver", value)
            }
            trackColor={{
                false: activeTheme.colors.border,
                true: activeTheme.colors.primary,
            }}
            thumbColor="#FFFFFF"
            accessibilityRole="switch"
            accessibilityLabel="Data Saver"
            accessibilityHint="Reduces the number of artworks loaded per page."

          />
        </View>
      </View>

      {/* Text Size */}
      <View style={styles.section}>
        <Text style={styles.settingTitle}>Text Size</Text>

        <Text style={styles.description}>
          Choose your preferred text size.
        </Text>

        <View style={styles.textSizeRow}>
          <Pressable
            style={[
                styles.sizeButton,
                settings.textSize === "default" && styles.selectedButton,
            ]}
            onPress={() => updateSetting("textSize", "default")}
            accessibilityRole="button"
            accessibilityLabel="Default text size"
            accessibilityHint="Selects the standard gallery layout with two artworks per row."
            accessibilityState={{
                selected: settings.textSize === "default",
            }}
            >
            <Text
              style={[
                styles.sizeButtonText,
                settings.textSize === "default" &&
                  styles.selectedButtonText,
              ]}
            >
              Default
            </Text>
          </Pressable>

          <Pressable
            style={[
                styles.sizeButton,
                settings.textSize === "large" && styles.selectedButton,
            ]}
            onPress={() => updateSetting("textSize", "large")}
            accessibilityRole="button"
            accessibilityLabel="Large text size"
            accessibilityHint="Selects the larger gallery layout with one artwork per row."
            accessibilityState={{
                selected: settings.textSize === "large",
            }}
            >
            <Text
              style={[
                styles.sizeButtonText,
                settings.textSize === "large" &&
                  styles.selectedButtonText,
              ]}
            >
              Large
            </Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.footer}>
        Pocket Gallery
      </Text>
    </SafeAreaView>
  );
}

const createStyles = (
  activeTheme: ReturnType<typeof getAppTheme>,
  isLarge: boolean
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: activeTheme.colors.background,
      padding: theme.spacing.medium,
    },

    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      gap: theme.spacing.medium,
      backgroundColor: activeTheme.colors.background,
    },

    heading: {
      fontSize: isLarge ? 34 : theme.fontSizes.largeHeading,
      fontWeight: theme.fontWeights.bold,
      color: activeTheme.colors.text,
    },

    subtitle: {
      fontSize: isLarge ? 18 : theme.fontSizes.small,
      color: activeTheme.colors.secondaryText,
      marginTop: theme.spacing.xs,
      marginBottom: theme.spacing.large,
    },

    section: {
      padding: theme.spacing.medium,
      borderWidth: 1,
      borderColor: activeTheme.colors.border,
      borderRadius: theme.borderRadius.medium,
      marginBottom: theme.spacing.medium,
      backgroundColor: activeTheme.colors.surface,
    },

    settingRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: theme.spacing.medium,
    },

    settingInfo: {
      flex: 1,
    },

    settingTitle: {
      fontSize: isLarge ? 24 : theme.fontSizes.title,
      fontWeight: theme.fontWeights.bold,
      color: activeTheme.colors.text,
    },

    description: {
      fontSize: isLarge ? 18 : theme.fontSizes.small,
      color: activeTheme.colors.secondaryText,
      marginTop: theme.spacing.xs,
    },

    textSizeRow: {
      flexDirection: "row",
      gap: theme.spacing.small,
      marginTop: theme.spacing.medium,
    },

    sizeButton: {
      flex: 1,
      padding: theme.spacing.medium,
      borderRadius: theme.borderRadius.small,
      borderWidth: 1,
      borderColor: activeTheme.colors.border,
      alignItems: "center",
    },

    selectedButton: {
      backgroundColor: activeTheme.colors.primary,
      borderColor: activeTheme.colors.primary,
    },

    sizeButtonText: {
      fontSize: isLarge ? 20 : theme.fontSizes.normal,
      color: activeTheme.colors.text,
      fontWeight: theme.fontWeights.medium,
    },

    selectedButtonText: {
      color: "#FFFFFF",
    },

    footer: {
      marginTop: theme.spacing.large,
      textAlign: "center",
      color: activeTheme.colors.secondaryText,
      fontSize: isLarge ? 18 : theme.fontSizes.small,
    },
  });