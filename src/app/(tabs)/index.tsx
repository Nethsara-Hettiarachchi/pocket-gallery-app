// src/app/(tabs)/index.tsx

// src/app/index.tsx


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

import { router } from "expo-router";
import { theme } from "../../constants/theme";
import { useArtworks } from "../../hooks/useArtworks";

export default function HomeScreen() {
  const [searchText, setSearchText] = useState("cat");
  const [query, setQuery] = useState("cat");

  const {
    artworks,
    total,
    loading,
    loadingMore,
    error,
    loadMore,
    hasMore,
  } = useArtworks(query);

  function handleSearch() {
    setQuery(searchText.trim());
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Pocket Gallery</Text>

      {/* Search section */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search artworks..."
          placeholderTextColor={theme.colors.secondaryText}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          accessibilityLabel="Search artworks"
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
        <Text style={styles.count}>
          Showing {artworks.length} of {total} artworks
        </Text>
      )}

      {/* Initial loading */}
      {loading && (
        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color={theme.colors.primary}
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
            onPress={handleSearch}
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
          data={artworks}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              onPress={() =>
                router.push(`/artwork/${item.id}`)
              }
              accessibilityRole="button"
              accessibilityLabel={`View details for ${item.title}`}
            >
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

              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>

              <Text style={styles.artist} numberOfLines={1}>
                {item.creator ?? "Artist unknown"}
              </Text>
            </Pressable>
          )}
          ListEmptyComponent={
            <Text style={styles.text}>No artworks found.</Text>
          }
          ListFooterComponent={
            hasMore ? (
              <Pressable onPress={loadMore} style={styles.loadMoreButton}>
                <Text>Load more</Text>
              </Pressable>
            ) : undefined
          }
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
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.small,
    color: theme.colors.text,
    fontSize: theme.fontSizes.normal,
  },

  searchButton: {
    backgroundColor: theme.colors.primary,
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
    color: theme.colors.secondaryText,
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
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.medium,
    backgroundColor: theme.colors.cardBackground,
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

  title: {
    fontSize: theme.fontSizes.title,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.text,
    marginTop: theme.spacing.small,
  },

  artist: {
    fontSize: theme.fontSizes.small,
    color: theme.colors.secondaryText,
    marginTop: theme.spacing.xs,
  },

  text: {
    fontSize: theme.fontSizes.normal,
    color: theme.colors.text,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.background,
    gap: theme.spacing.medium,
  },

  loadMoreButton: {
    borderWidth: 1,
    borderColor: theme.colors.primary,
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.medium,
    alignItems: "center",
    marginVertical: theme.spacing.medium,
  },

  loadMoreText: {
    color: theme.colors.primary,
    fontSize: theme.fontSizes.normal,
    fontWeight: "bold",
  },
});
