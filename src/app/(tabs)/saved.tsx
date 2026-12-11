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

import { router, useFocusEffect } from "expo-router";
import { theme } from "../../constants/theme";
import { useSavedArtworks } from "../../hooks/useSavedArtworks";

export default function SavedScreen() {
  const {
    artworks,
    loading,
    error,
    removeArtwork,
    loadSavedArtworks,
  } = useSavedArtworks();

  // Refresh the gallery whenever this tab becomes active
  useFocusEffect(
    useCallback(() => {
      loadSavedArtworks();
    }, [loadSavedArtworks])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Gallery</Text>

      <Text style={styles.subtitle}>
        Your personal collection of favourite artworks.
      </Text>

      <Text style={styles.count}>
        {artworks.length} saved artworks
      </Text>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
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

          <Text style={styles.emptyTitle}>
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
          data={artworks}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {item.imageUrl ? (
                <Image
                  source={{ uri: item.imageUrl }}
                  style={styles.image}
                  resizeMode="contain"
                  accessibilityLabel={item.title}
                />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <Text>No image available</Text>
                </View>
              )}

              <View style={styles.cardContent}>
                <Text style={styles.artworkTitle} numberOfLines={2}>
                  {item.title}
                </Text>

                <Text style={styles.artist} numberOfLines={1}>
                  {item.creator ?? "Artist unknown"}
                </Text>

                <Pressable
                  style={styles.removeButton}
                  onPress={() => removeArtwork(item.id)}
                  accessibilityRole="button"
                  accessibilityLabel={`Remove ${item.title}`}
                >
                  <Text style={styles.removeButtonText}>
                    Remove
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.medium,
  },
  heading: {
    fontSize: theme.fontSizes.largeHeading,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: theme.fontSizes.small,
    color: theme.colors.secondaryText,
    marginTop: theme.spacing.xs,
  },
  count: {
    fontSize: theme.fontSizes.small,
    color: theme.colors.secondaryText,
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
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: theme.colors.imageBackground,
  },
  imagePlaceholder: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: theme.colors.imageBackground,
    justifyContent: "center",
    alignItems: "center",
  },
  cardContent: {
    padding: theme.spacing.small,
  },
  artworkTitle: {
    fontSize: theme.fontSizes.title,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.text,
  },
  artist: {
    fontSize: theme.fontSizes.small,
    color: theme.colors.secondaryText,
    marginTop: theme.spacing.xs,
  },
  removeButton: {
    marginTop: theme.spacing.small,
    padding: theme.spacing.small,
    borderRadius: theme.borderRadius.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: "center",
  },
  removeButtonText: {
    color: theme.colors.primary,
    fontWeight: "bold",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: theme.spacing.medium,
  },
  text: {
  fontSize: theme.fontSizes.normal,
  color: theme.colors.text,
},
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: theme.spacing.large,
  },
  emptyIcon: {
    fontSize: 55,
    color: theme.colors.primary,
  },
  emptyTitle: {
    fontSize: theme.fontSizes.title,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.text,
    marginTop: theme.spacing.medium,
  },
  emptyText: {
    fontSize: theme.fontSizes.normal,
    color: theme.colors.secondaryText,
    textAlign: "center",
    marginTop: theme.spacing.small,
  },
  exploreButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.medium,
    borderRadius: theme.borderRadius.medium,
    marginTop: theme.spacing.large,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});

