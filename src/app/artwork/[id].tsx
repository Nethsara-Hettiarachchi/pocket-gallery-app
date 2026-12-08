// src/app/artwork/[id].tsx



import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import {
    ArtworkDetails,
    getArtworkById,
} from "../../api/museum";
import { theme } from "../../constants/theme";

export default function ArtworkDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [artwork, setArtwork] = useState<ArtworkDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    async function loadDetails() {
      try {
        setLoading(true);
        setError(null);

        const result = await getArtworkById(id, controller.signal);

        if (!controller.signal.aborted) {
          setArtwork(result);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          console.error("Artwork details error:", err);
          setError("Unable to load artwork details. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadDetails();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.text}>Loading artwork details...</Text>
      </View>
    );
  }

  if (error || !artwork) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>
          {error ?? "Artwork not found."}
        </Text>
      </View>
    );
  }

  
const details = [
  { label: "Artist", value: artwork.creator },
  { label: "Creation date", value: artwork.creationDate },
  { label: "Culture", value: artwork.culture },
  { label: "Technique", value: artwork.technique },
  { label: "Department", value: artwork.department },
  { label: "Measurements", value: artwork.measurements },
  { label: "Collection", value: artwork.collection },
  { label: "Credit line", value: artwork.creditline },
]
  .filter(
    (item) =>
      item.value !== null &&
      item.value !== undefined &&
      String(item.value).trim() !== ""
  )
  .map((item) => ({
    ...item,
    value: String(item.value),
  }));


  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {artwork.imageUrl ? (
        <Image
          source={{ uri: artwork.imageUrl }}
          style={styles.image}
          resizeMode="contain"
          accessibilityLabel={artwork.title}
        />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.text}>No image available</Text>
        </View>
      )}

      <Text style={styles.title}>{artwork.title}</Text>

      {artwork.description?.trim() ? (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About this artwork</Text>
          <Text style={styles.text}>{artwork.description}</Text>
        </View>
      ) : null}

      {details.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Artwork information</Text>

          {details.map((item) => (
            <View key={item.label} style={styles.detailRow}>
              <Text style={styles.label}>{item.label}</Text>
              <Text style={styles.text}>{item.value}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.medium,
    paddingBottom: theme.spacing.large,
  },
  image: {
    width: "100%",
    height: 350,
    backgroundColor: theme.colors.imageBackground,
    borderRadius: theme.borderRadius.medium,
  },
  imagePlaceholder: {
    height: 250,
    backgroundColor: theme.colors.imageBackground,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: theme.borderRadius.medium,
  },
  title: {
    fontSize: theme.fontSizes.largeHeading,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.text,
    marginTop: theme.spacing.medium,
  },
  section: {
    marginTop: theme.spacing.large,
  },
  sectionTitle: {
    fontSize: theme.fontSizes.title,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.small,
  },
  detailRow: {
    paddingVertical: theme.spacing.small,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  label: {
    fontSize: theme.fontSizes.small,
    fontWeight: "bold",
    color: theme.colors.secondaryText,
    marginBottom: theme.spacing.xs,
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
    padding: theme.spacing.large,
    gap: theme.spacing.medium,
  },
});
