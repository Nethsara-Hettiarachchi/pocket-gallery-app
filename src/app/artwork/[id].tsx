// src/app/artwork/[id].tsx



import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";
import { useSavedArtworks } from "../../hooks/useSavedArtworks";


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

    const {
    artworks: savedItems,
    saveArtwork,
    removeArtwork,
    error: saveError,
    } = useSavedArtworks();

    const isSaved = savedItems.some(
    (item) => item.id === artwork?.id
    );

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
    <Pressable
      onPress={() => router.back()}
      style={styles.backButton}
      accessibilityRole="button"
      accessibilityLabel="Go back to artwork search"
    >
      <Text style={styles.backButtonText}>← Back</Text>
    </Pressable>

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

      <Pressable
    style={styles.saveButton}
    onPress={() => {
        if (isSaved) {
        removeArtwork(artwork.id);
        } else {
        saveArtwork({
            id: artwork.id,
            title: artwork.title,
            creator: artwork.creator,
            imageUrl: artwork.imageUrl,
        });
        }
    }}
    accessibilityRole="button"
    accessibilityLabel={
        isSaved ? "Remove from saved artworks" : "Save artwork"
    }
    >
    <Text style={styles.saveButtonText}>
        {isSaved ? "✓ Saved — Remove" : "+ Save to My Gallery"}
    </Text>
    </Pressable>

    {saveError ? (
    <Text style={styles.errorText}>{saveError}</Text>
    ) : null}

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
  backButton: {
  alignSelf: "flex-start",
  paddingVertical: theme.spacing.small,
  paddingHorizontal: theme.spacing.medium,
  marginBottom: theme.spacing.medium,
  borderRadius: theme.borderRadius.medium,
  backgroundColor: theme.colors.cardBackground,
  borderWidth: 1,
  borderColor: theme.colors.border,
},

backButtonText: {
  fontSize: theme.fontSizes.normal,
  fontWeight: "bold",
  color: theme.colors.text,
},
saveButton: {
  marginTop: theme.spacing.medium,
  padding: theme.spacing.medium,
  borderRadius: theme.borderRadius.medium,
  backgroundColor: theme.colors.primary,
  alignItems: "center",
},

saveButtonText: {
  color: "white",
  fontSize: theme.fontSizes.normal,
  fontWeight: "bold",
},

errorText: {
  color: "red",
  marginTop: theme.spacing.small,
},
});
