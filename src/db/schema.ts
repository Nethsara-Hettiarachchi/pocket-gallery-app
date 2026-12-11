// src/db/schema.ts


import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const savedArtworks = sqliteTable("saved_artworks", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
  creator: text("creator"),
  imageUrl: text("image_url"),
  savedAt: text("saved_at").notNull(),
});

export const appSettings = sqliteTable("app_settings", {
  key: text("setting_key").primaryKey(),
  value: text("setting_value").notNull(),
});
