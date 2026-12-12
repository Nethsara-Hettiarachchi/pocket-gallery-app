// src/db/schema.ts


import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const savedArtworks = sqliteTable("saved_artworks", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
  creator: text("creator"),
  imageUrl: text("image_url"),
  localImageUri: text("local_image_uri"),
  description: text("description"),
  creationDate: text("creation_date"),
  culture: text("culture"),
  technique: text("technique"),
  department: text("department"),
  measurements: text("measurements"),
  collection: text("collection"),
  creditline: text("creditline"),
  savedAt: text("saved_at").notNull(),
});

export const appSettings = sqliteTable("app_settings", {
  key: text("setting_key").primaryKey(),
  value: text("setting_value").notNull(),
});
