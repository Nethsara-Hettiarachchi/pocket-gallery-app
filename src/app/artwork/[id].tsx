// src/app/artwork/[id].tsx


import { StyleSheet, Text, View } from "react-native";

export default function ArtworkDetailsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Artwork Details</Text>
      <Text>Artwork information will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
});
