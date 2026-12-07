// src/app/index.tsx

import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { theme } from "../constants/theme";
import { useArtworks } from "../hooks/useArtworks";

export default function HomeScreen() {
  const { artworks, loading, error } = useArtworks("cat");

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.text}>Loading artworks...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Home</Text>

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

            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>

            <Text style={styles.artist} numberOfLines={1}>
              {item.creator ?? "Artist unknown"}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.text}>No artworks found.</Text>
        }
      />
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
});
