// src/app/(tabs)/saved.tsx


import { useCallback } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { router, useFocusEffect } from "expo-router";
import { getAppTheme, theme } from "../../constants/theme";
import { useAppSettings } from "../../hooks/useAppSettings";
import { useSavedArtworks } from "../../hooks/useSavedArtworks";

export default function SavedScreen() {
  const { settings } = useAppSettings();

  const activeTheme = getAppTheme(settings.highContrast);
  const isLarge = settings.textSize === "large";
  const styles = createStyles(activeTheme, isLarge);

  const {
    artworks,
    loading,
    error,
    removeArtwork,
    loadSavedArtworks,
  } = useSavedArtworks();

  useFocusEffect(
    useCallback(() => {
      loadSavedArtworks();
    }, [loadSavedArtworks])
  );

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <Text style={styles.heading}>My Gallery</Text>

      <Text style={styles.subtitle}>
        Your personal collection of favourite artworks.
      </Text>

      <Text
        style={styles.count}
        accessibilityRole="text"
        accessibilityLiveRegion="polite"
      >
        {artworks.length} saved artworks
      </Text>

      {loading ? (
        <View
          style={styles.center}
          accessible={true}
          accessibilityRole="progressbar"
          accessibilityLabel="Loading your saved artworks"
        >
          <ActivityIndicator
            size="large"
            color={activeTheme.colors.primary}
          />
          <Text style={styles.text}>Loading your gallery...</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.text}>{error}</Text>

          <Pressable
            style={styles.exploreButton}
            onPress={loadSavedArtworks}
          >
            <Text style={styles.buttonText}>Try again</Text>
          </Pressable>
        </View>
      ) : artworks.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>♡</Text>

          <Text
            style={styles.emptyTitle}
            accessibilityRole="header"
          >
            Your gallery is empty
          </Text>

          <Text style={styles.emptyText}>
            Explore artworks and save your favourites here.
          </Text>

          <Pressable
            style={styles.exploreButton}
            onPress={() => router.navigate("/(tabs)")}
          >
            <Text style={styles.buttonText}>
              Explore artworks
            </Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          key={isLarge ? "large" : "default"}
          data={artworks}
          keyExtractor={(item) => item.id.toString()}
          numColumns={isLarge ? 1 : 2}
          columnWrapperStyle={isLarge ? undefined : styles.row}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => {
            console.log("SAVED IMAGE PATH:", item.localImageUri);

            return (
              <View style={styles.card}>
                <Pressable
                  onPress={() => router.push(`/artwork/${item.id}`)}
                  accessibilityRole="button"
                  accessibilityLabel={`${item.title}, by ${item.creator ?? "unknown artist"}`}
                  accessibilityHint="Double tap to open artwork details."
                >
                  {item.localImageUri || item.imageUrl ? (
                    <Image
                        source={{ uri: item.localImageUri || item.imageUrl || "" }}
                        style={isLarge ? styles.largeImage : styles.image}
                        resizeMode="contain"
                        accessible={false}
                    />
                  ) : (
                    <View
                      style={[
                        styles.imagePlaceholder,
                        isLarge && styles.largeImage,
                      ]}
                    >
                      <Text style={styles.text}>
                        No image available
                      </Text>
                    </View>
                  )}

                  <View style={styles.cardContent}>
                    <Text
                      style={styles.artworkTitle}
                      numberOfLines={2}
                    >
                      {item.title}
                    </Text>

                    <Text style={styles.artist} numberOfLines={1}>
                      {item.creator ?? "Artist unknown"}
                    </Text>
                  </View>
                </Pressable>

                <View style={styles.cardContent}>
                  <Pressable
                    style={styles.removeButton}
                    onPress={() => removeArtwork(item.id)}
                    accessibilityRole="button"
                    accessibilityLabel={`Remove ${item.title} from My Gallery`}
                    accessibilityHint="Removes this artwork from your saved collection."
                  >
                    <Text style={styles.removeButtonText}>
                      Remove
                    </Text>
                  </Pressable>
                </View>
              </View>
            );
          }}
        />
      )}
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
    heading: {
      fontSize: theme.fontSizes.largeHeading,
      fontWeight: theme.fontWeights.bold,
      color: activeTheme.colors.text,
    },
    subtitle: {
      fontSize: theme.fontSizes.small,
      color: activeTheme.colors.secondaryText,
      marginTop: theme.spacing.xs,
    },
    count: {
      fontSize: theme.fontSizes.small,
      color: activeTheme.colors.secondaryText,
      marginTop: theme.spacing.large,
      marginBottom: theme.spacing.medium,
    },
    list: {
      paddingBottom: theme.spacing.large,
    },
    row: {
      justifyContent: "space-between",
    },
    card: {
      flex: 1,
      marginHorizontal: theme.spacing.xs,
      marginBottom: theme.spacing.medium,
      backgroundColor: activeTheme.colors.cardBackground,
      borderRadius: theme.borderRadius.medium,
      borderWidth: 1,
      borderColor: activeTheme.colors.border,
      overflow: "hidden",
    },
    image: {
      width: "100%",
      aspectRatio: 1,
      backgroundColor: activeTheme.colors.imageBackground,
    },
    largeImage: {
      width: "100%",
      aspectRatio: 1,
      backgroundColor: activeTheme.colors.imageBackground,
    },
    imagePlaceholder: {
      width: "100%",
      aspectRatio: 1,
      backgroundColor: activeTheme.colors.imageBackground,
      justifyContent: "center",
      alignItems: "center",
    },
    cardContent: {
      padding: theme.spacing.small,
    },
    artworkTitle: {
      fontSize: isLarge ? 26 : theme.fontSizes.title,
      fontWeight: theme.fontWeights.bold,
      color: activeTheme.colors.text,
    },
    artist: {
      fontSize: isLarge ? 20 : theme.fontSizes.small,
      color: activeTheme.colors.secondaryText,
      marginTop: theme.spacing.xs,
    },
    removeButton: {
      marginTop: theme.spacing.small,
      padding: theme.spacing.small,
      borderRadius: theme.borderRadius.medium,
      borderWidth: 1,
      borderColor: activeTheme.colors.border,
      alignItems: "center",
    },
    removeButtonText: {
      color: activeTheme.colors.primary,
      fontWeight: "bold",
      fontSize: isLarge ? 18 : theme.fontSizes.normal,
    },
    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      gap: theme.spacing.medium,
    },
    text: {
      fontSize: theme.fontSizes.normal,
      color: activeTheme.colors.text,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: theme.spacing.large,
    },
    emptyIcon: {
      fontSize: 55,
      color: activeTheme.colors.primary,
    },
    emptyTitle: {
      fontSize: theme.fontSizes.title,
      fontWeight: theme.fontWeights.bold,
      color: activeTheme.colors.text,
      marginTop: theme.spacing.medium,
    },
    emptyText: {
      fontSize: theme.fontSizes.normal,
      color: activeTheme.colors.secondaryText,
      textAlign: "center",
      marginTop: theme.spacing.small,
    },
    exploreButton: {
      backgroundColor: activeTheme.colors.primary,
      padding: theme.spacing.medium,
      borderRadius: theme.borderRadius.medium,
      marginTop: theme.spacing.large,
    },
    buttonText: {
      color: "#FFFFFF",
      fontWeight: "bold",
    },
  });
