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
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  ArtworkDetails,
  getArtworkById,
} from "../../api/museum";
import { getAppTheme, theme } from "../../constants/theme";
import { useAppSettings } from "../../hooks/useAppSettings";
import { useSavedArtworks } from "../../hooks/useSavedArtworks";

// Extend the API artwork type with the local image path.
type ArtworkWithLocalImage = ArtworkDetails & {
  localImageUri?: string | null;
};

export default function ArtworkDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { settings } = useAppSettings();
  const activeTheme = getAppTheme(settings.highContrast);
  const styles = createStyles(activeTheme);

  const [artwork, setArtwork] =
    useState<ArtworkWithLocalImage | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const {
    artworks: savedItems,
    loading: savedLoading,
    saveArtwork,
    removeArtwork,
    error: saveError,
  } = useSavedArtworks();

  const isSaved = savedItems.some(
    (item) => item.id === artwork?.id
  );

  useEffect(() => {
    if (!id || savedLoading) return;

    const controller = new AbortController();

    async function loadDetails() {
      const cachedArtwork = savedItems.find(
        (item) => item.id === Number(id)
      );

      // Display the locally saved artwork first.
      if (cachedArtwork) {
        setArtwork(cachedArtwork as ArtworkWithLocalImage);
        setLoading(false);
      } else {
        setLoading(true);
        setArtwork(null);
      }

      setError(null);

      try {
        // Try to fetch the latest artwork details.
        const result = await getArtworkById(
          id,
          controller.signal
        );

        if (!controller.signal.aborted) {
          setArtwork({
            ...result,
            // Preserve the locally downloaded image.
            localImageUri: cachedArtwork?.localImageUri ?? null,
          });
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          console.log("Artwork API unavailable:", err);

          if (!cachedArtwork) {
            setError(
              "Unable to load artwork details. Please check your internet connection."
            );
          }
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadDetails();

    return () => controller.abort();
  }, [id, savedLoading, savedItems]);

  if (loading) {
    return (
      <View
        style={styles.center}
        accessible={true}
        accessibilityRole="progressbar"
        accessibilityLabel="Loading artwork details"
      >
        <ActivityIndicator
          size="large"
          color={activeTheme.colors.primary}
        />
        <Text style={styles.text}>
          Loading artwork details...
        </Text>
      </View>
    );
  }

  if (error || !artwork) {
    return (
       <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right", "bottom"]}>
      <View style={styles.center}>
        <Text style={styles.text}>
          {error ?? "Artwork not found."}
        </Text>

        <Pressable
          onPress={() => router.back()}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text style={styles.backButtonText}>
            ← Back
          </Text>
        </Pressable>
      </View>
      </SafeAreaView>
    );
  }

  // Prefer the locally downloaded image.
  // Use the online image URL if no local copy exists.
  const displayImageUri =
    artwork.localImageUri || artwork.imageUrl;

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
    <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right", "bottom"]}>
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Pressable
        onPress={() => router.back()}
        style={styles.backButton}
        accessibilityRole="button"
        accessibilityLabel="Go back to artwork search"
        accessibilityHint="Returns to the previous screen."
      >
        <Text style={styles.backButtonText}>
          ← Back
        </Text>
      </Pressable>

      {displayImageUri ? (
        <Image
          source={{ uri: displayImageUri }}
          style={styles.image}
          resizeMode="contain"
          accessible={true}
          accessibilityLabel={`Image of ${artwork.title}`}
        />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.text}>
            No image available
          </Text>
        </View>
      )}

      <Text
        style={styles.title}
        accessibilityRole="header"
      >
        {artwork.title}
      </Text>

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
              description: artwork.description,
              creationDate: artwork.creationDate,
              culture: artwork.culture,
              technique: artwork.technique,
              department: artwork.department,
              measurements: artwork.measurements,
              collection: artwork.collection,
              creditline: artwork.creditline,
            });
          }
        }}
        accessibilityRole="button"
        accessibilityLabel={
          isSaved
            ? `Remove ${artwork.title} from My Gallery`
            : `Save ${artwork.title} to My Gallery`
        }
        accessibilityHint={
          isSaved
            ? "Removes this artwork from your saved collection."
            : "Adds this artwork to your saved collection."
        }
        accessibilityState={{ selected: isSaved }}
      >
        <Text style={styles.saveButtonText}>
          {isSaved
            ? "✓ Saved — Remove"
            : "+ Save to My Gallery"}
        </Text>
      </Pressable>

      {saveError ? (
        <Text style={styles.errorText}>
          {saveError}
        </Text>
      ) : null}

      {artwork.description?.trim() ? (
        <View style={styles.section}>
          <Text
            style={styles.sectionTitle}
            accessibilityRole="header"
          >
            About this artwork
          </Text>

          <Text style={styles.text}>
            {artwork.description}
          </Text>
        </View>
      ) : null}

      {details.length > 0 && (
        <View style={styles.section}>
          <Text
            style={styles.sectionTitle}
            accessibilityRole="header"
          >
            Artwork information
          </Text>

          {details.map((item) => (
            <View
              key={item.label}
              style={styles.detailRow}
            >
              <Text style={styles.label}>
                {item.label}
              </Text>

              <Text style={styles.text}>
                {item.value}
              </Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (
  activeTheme: ReturnType<typeof getAppTheme>
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: activeTheme.colors.background,
    },
    content: {
      padding: theme.spacing.medium,
      paddingBottom: theme.spacing.large,
    },
    image: {
      width: "100%",
      height: 350,
      backgroundColor: activeTheme.colors.imageBackground,
      borderRadius: theme.borderRadius.medium,
    },
    imagePlaceholder: {
      height: 250,
      backgroundColor: activeTheme.colors.imageBackground,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: theme.borderRadius.medium,
    },
    title: {
      fontSize: theme.fontSizes.largeHeading,
      fontWeight: theme.fontWeights.bold,
      color: activeTheme.colors.text,
      marginTop: theme.spacing.medium,
    },
    section: {
      marginTop: theme.spacing.large,
    },
    sectionTitle: {
      fontSize: theme.fontSizes.title,
      fontWeight: theme.fontWeights.bold,
      color: activeTheme.colors.text,
      marginBottom: theme.spacing.small,
    },
    detailRow: {
      paddingVertical: theme.spacing.small,
      borderBottomWidth: 1,
      borderBottomColor: activeTheme.colors.border,
    },
    label: {
      fontSize: theme.fontSizes.small,
      fontWeight: "bold",
      color: activeTheme.colors.secondaryText,
      marginBottom: theme.spacing.xs,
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
      padding: theme.spacing.large,
      gap: theme.spacing.medium,
    },
    backButton: {
      alignSelf: "flex-start",
      paddingVertical: theme.spacing.small,
      paddingHorizontal: theme.spacing.medium,
      marginBottom: theme.spacing.medium,
      borderRadius: theme.borderRadius.medium,
      backgroundColor: activeTheme.colors.cardBackground,
      borderWidth: 1,
      borderColor: activeTheme.colors.border,
    },
    backButtonText: {
      fontSize: theme.fontSizes.normal,
      fontWeight: "bold",
      color: activeTheme.colors.text,
    },
    saveButton: {
      marginTop: theme.spacing.medium,
      padding: theme.spacing.medium,
      borderRadius: theme.borderRadius.medium,
      backgroundColor: activeTheme.colors.primary,
      alignItems: "center",
    },
    saveButtonText: {
      color: "#FFFFFF",
      fontSize: theme.fontSizes.normal,
      fontWeight: "bold",
    },
    errorText: {
      color: activeTheme.colors.accent,
      marginTop: theme.spacing.small,
    },
  });