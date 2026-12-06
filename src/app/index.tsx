
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useArtworks } from "../hooks/useArtworks";

export default function Index() {
  const { artworks, loading, error } = useArtworks();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading artworks...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Pocket Gallery</Text>

      <FlatList
        data={artworks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {item.imageUrl && (
              <Image
                source={{ uri: item.imageUrl }}
                style={styles.image}
                resizeMode="contain"
                accessibilityLabel={item.title}
              />
            )}

            <Text style={styles.title}>
              {item.title}
            </Text>

            <Text style={styles.artist}>
              {item.creator ?? "Artist unknown"}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text>No artworks found.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#FFFFFF",
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    marginBottom: 24,
  },
  image: {
    width: "100%",
    height: 220,
    backgroundColor: "#F2F2F2",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
  },
  artist: {
    fontSize: 15,
    color: "#555555",
    marginTop: 4,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
});
