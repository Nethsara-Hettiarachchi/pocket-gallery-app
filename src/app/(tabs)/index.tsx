// src/app/(tabs)/index.tsx


import { useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { router } from "expo-router";
import { getAppTheme, theme } from "../../constants/theme";
import { useAppSettings } from "../../hooks/useAppSettings";
import { useArtworks } from "../../hooks/useArtworks";

export default function HomeScreen() {
    const { settings } = useAppSettings();
    const activeTheme = getAppTheme(settings.highContrast);
    const isLarge = settings.textSize === "large";
    const styles = createStyles(activeTheme, isLarge);

  const [searchText, setSearchText] = useState("");

const [query, setQuery] = useState(() => {
  const randomTopics = [
    "portrait",
    "landscape",
    "flowers",
    "animals",
    "sculpture",
    "abstract",
    "nature",
    "architecture",
  ];

  const randomIndex = Math.floor(Math.random() * randomTopics.length);

  return randomTopics[randomIndex];
});

  const {
     artworks,
    total,
    loading,
    loadingMore,
    error,
    loadMore,
    retry,
    hasMore,
  } = useArtworks(query);

  function handleSearch() {
    setQuery(searchText.trim());
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <Text style={styles.heading}>Pocket Gallery</Text>

      {/* Search section */}
      <View style={styles.searchContainer}>
        <TextInput
        style={styles.input}
        value={searchText}
        onChangeText={setSearchText}
        placeholder="Search artworks..."
        placeholderTextColor={activeTheme.colors.secondaryText}
        onSubmitEditing={handleSearch}
        returnKeyType="search"
        accessibilityRole="search"
        accessibilityLabel="Search artworks"
        accessibilityHint="Enter an artwork name or keyword, then press Search."
        />

        <Pressable
          style={styles.searchButton}
          onPress={handleSearch}
          accessibilityRole="button"
          accessibilityLabel="Search artworks"
        >
          <Text style={styles.buttonText}>Search</Text>
        </Pressable>
      </View>

      {/* Artwork count */}
      {!loading && !error && (
        <Text
            style={styles.count}
            accessibilityRole="text"
            accessibilityLiveRegion="polite"
            >
            Showing {artworks.length} of {total} artworks
        </Text>
      )}

      {/* Initial loading */}
      {loading && (
        <View
            style={styles.center}
            accessible={true}
            accessibilityRole="progressbar"
            accessibilityLabel="Loading artworks"
        >
            <ActivityIndicator
            size="large"
            color={activeTheme.colors.primary}
            />
            <Text style={styles.text}>Loading artworks...</Text>
        </View>
        )}

      {/* Error and retry */}
      {!loading && error && (
        <View style={styles.center}>
          <Text style={styles.text}>{error}</Text>

          <Pressable
            style={styles.searchButton}
            onPress={retry}
            accessibilityRole="button"
            accessibilityLabel="Retry artwork search"
            >
            <Text style={styles.buttonText}>Retry</Text>
            </Pressable>
        </View>
      )}

      {/* Artwork gallery */}
      {!loading && !error && (
        <FlatList
         key={isLarge ? "large" : "default"}
          data={artworks}
          keyExtractor={(item) => item.id.toString()}
          numColumns={isLarge ? 1 : 2}
        columnWrapperStyle={isLarge ? undefined : styles.row}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable
            style={styles.card}
            onPress={() => router.push(`/artwork/${item.id}`)}
            accessibilityRole="button"
            accessibilityLabel={`${item.title}, by ${item.creator ?? "unknown artist"}`}
            accessibilityHint="Double tap to open artwork details."
            >
              {item.imageUrl ? (
                <Image
                  source={{ uri: item.imageUrl }}
                  style={isLarge ? styles.largeImage : styles.image}
                  resizeMode="contain"
                  accessible={false}
                />
              ) : (
                <View
                    style={[
                        styles.imagePlaceholder,
                        isLarge && styles.largeImage,
                    ]}>
                  <Text style={styles.text}>No image available</Text>
                </View>
              )}

              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>

              <Text style={styles.artist} numberOfLines={1}>
                {item.creator ?? "Artist unknown"}
              </Text>
            </Pressable>
          )}
          ListEmptyComponent={
            <Text
                style={styles.text}
                accessibilityRole="text"
            >
                No artworks found. Try another search term.
            </Text>
            }
          ListFooterComponent={
            hasMore ? (
              <Pressable
                onPress={loadMore}
                style={styles.loadMoreButton}
                disabled={loadingMore}
                accessibilityRole="button"
                accessibilityLabel={loadingMore ? "Loading more artworks" : "Load more artworks"}
                accessibilityHint="Loads the next group of artworks."
                accessibilityState={{ disabled: loadingMore, busy: loadingMore }}
                >
                <Text style={styles.loadMoreText}>
                    {loadingMore ? "Loading..." : "Load more"}
                </Text>
                </Pressable>
            ) : undefined
          }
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
      marginBottom: theme.spacing.medium,
    },

    searchContainer: {
      flexDirection: "row",
      gap: theme.spacing.small,
      marginBottom: theme.spacing.medium,
    },

    input: {
      flex: 1,
      borderWidth: 1,
      borderColor: activeTheme.colors.border,
      borderRadius: theme.borderRadius.medium,
      padding: theme.spacing.small,
      color: activeTheme.colors.text,
      fontSize: theme.fontSizes.normal,
      backgroundColor: activeTheme.colors.surface,
    },

    searchButton: {
      backgroundColor: activeTheme.colors.primary,
      borderRadius: theme.borderRadius.medium,
      padding: theme.spacing.medium,
      justifyContent: "center",
      alignItems: "center",
    },

    buttonText: {
      color: "#FFFFFF",
      fontWeight: "bold",
    },

    count: {
      color: activeTheme.colors.secondaryText,
      fontSize: theme.fontSizes.small,
      marginBottom: theme.spacing.small,
    },

    list: {
      paddingBottom: theme.spacing.large,
    },

    row: {
      justifyContent: "space-between",
    },

    card: {
      flex: 1,
      marginBottom: theme.spacing.medium,
      marginHorizontal: theme.spacing.xs,
      padding: theme.spacing.small,
      borderWidth: 1,
      borderColor: activeTheme.colors.border,
      borderRadius: theme.borderRadius.medium,
      backgroundColor: activeTheme.colors.cardBackground,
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

    title: {
    fontSize: isLarge ? 26 : theme.fontSizes.title,
    fontWeight: theme.fontWeights.bold,
    color: activeTheme.colors.text,
    marginTop: theme.spacing.small,
    },

    artist: {
    fontSize: isLarge ? 20 : theme.fontSizes.small,
    color: activeTheme.colors.secondaryText,
    marginTop: theme.spacing.xs,
    },

    text: {
      fontSize: theme.fontSizes.normal,
      color: activeTheme.colors.text,
    },

    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: activeTheme.colors.background,
      gap: theme.spacing.medium,
    },

    loadMoreButton: {
      borderWidth: 1,
      borderColor: activeTheme.colors.primary,
      borderRadius: theme.borderRadius.medium,
      padding: theme.spacing.medium,
      alignItems: "center",
      marginVertical: theme.spacing.medium,
    },

    loadMoreText: {
      color: activeTheme.colors.primary,
      fontSize: theme.fontSizes.normal,
      fontWeight: "bold",
    },
  });

