// src/utils/imageStorage.ts


import * as FileSystem from "expo-file-system/legacy";
import { Platform } from "react-native";

export async function saveImageLocally(
  imageUrl: string | null,
  artworkId: number
): Promise<string | null> {
  if (!imageUrl) {
    return null;
  }

  // Local permanent image storage is currently for mobile.
  if (Platform.OS === "web") {
    return null;
  }

  try {
    const directory = FileSystem.documentDirectory;

    if (!directory) {
      return null;
    }

    const folder = `${directory}artwork-images/`;

    await FileSystem.makeDirectoryAsync(folder, {
      intermediates: true,
    });

    const localUri = `${folder}${artworkId}.jpg`;

    // Reuse the image if it has already been downloaded.
    const existingFile = await FileSystem.getInfoAsync(localUri);

    if (existingFile.exists) {
      return localUri;
    }

    const result = await FileSystem.downloadAsync(
      imageUrl,
      localUri
    );

    return result.uri;
  } catch (error) {
    console.log("IMAGE DOWNLOAD ERROR:", error);
    return null;
  }
}
export async function deleteImageLocally(
  localImageUri: string | null
): Promise<void> {
  if (!localImageUri || Platform.OS === "web") return;

  try {
    const fileInfo = await FileSystem.getInfoAsync(localImageUri);

    if (fileInfo.exists) {
      await FileSystem.deleteAsync(localImageUri);
      console.log("LOCAL IMAGE DELETED:", localImageUri);
    }
  } catch (error) {
    console.log("IMAGE DELETE ERROR:", error);
  }
}