# Pocket Gallery

A mobile app for browsing the Cleveland Museum of Art's open collection. You can search artworks, read about them, and save your favourites so they open offline.

Built for the Graded UI Exercise with React Native, Expo and SQLite.

- **Expo SDK:** 58 (expo ~58.1, React Native 0.88)
- **Data source:** [Cleveland Museum of Art Open Access API](https://openaccess-api.clevelandart.org/) (CC0, no API key or account needed)

## Features

- Search the museum collection and load more results with a button
- Detail screen with the picture and facts about each artwork
- Save and remove artworks in **My Gallery**; saved works keep their picture and facts offline
- Settings: high contrast, data saver (smaller pages) and a large layout
- Loading, empty and error states, with a Retry option

## How to run

### 1. Requirements

- [Node.js](https://nodejs.org/) (current LTS) and npm
- The **Expo Go** app on your phone (it must support SDK 58; update it from the App Store or Google Play)
- Your phone and computer on the same Wi-Fi network

### 2. Install and start

```bash
git clone https://github.com/Nethsara-Hettiarachchi/pocket-gallery-app.git
cd pocket-gallery-app
npm install
npx expo start
```

### 3. Open on your phone

- **Android:** open Expo Go and scan the QR code shown in the terminal.
- **iPhone:** open the Camera app, scan the QR code, and tap the link to open Expo Go.

If the phone cannot connect (for example on a school network), run `npx expo start --tunnel` instead.

### Other ways to run

```bash
npx expo start --android   # Android emulator
npx expo start --ios       # iOS simulator (macOS only)
npx expo start --web       # browser
```

The web version uses a small proxy (`api-server/`, hosted on Vercel) because browsers block direct calls to the museum API. The phone app calls the museum API directly, so you do not need to run the proxy.

## Using the app

1. **Explore:** type a word, press Search, and press **Load more** for more results.
2. Tap a card to open the **detail screen** and press **Save to My Gallery**.
3. **My Gallery** shows your saved works. They also open without a network connection.
4. **Settings** switches high contrast, data saver and the large layout. Your choices are kept after you restart the app.

## Project structure

```
src/
  api/        museum.ts: fetches artworks from the museum API
  hooks/      useArtworks, useSavedArtworks, useAppSettings: state and data logic
  db/         schema.ts, database.ts: SQLite tables with Drizzle
  utils/      imageStorage.ts: saves picture files for offline use
  constants/  theme.ts: colours, font sizes and spacing
  app/        screens (Expo Router): Explore, My Gallery, Settings, detail
design/       wireframes
api-server/   web-only proxy for the museum API
```

Screens only render. Network calls live in `api/`, state and database calls in `hooks/`, and storage in `db/`.

## Data and storage

- Search results are fetched fresh from the museum API and are not stored.
- Saved artworks and settings are stored in a local SQLite database on the device. Pictures of saved works are downloaded to the device so they work offline.

## Troubleshooting

- **QR code does not connect:** use `npx expo start --tunnel`.
- **"Incompatible SDK version" in Expo Go:** update Expo Go to the latest version.
- **Stale code or odd errors:** run `npx expo start --clear`.
- **Pictures do not show on the web version:** the proxy may be unavailable; use the phone app.

## Credits

Artwork data and images are provided by the Cleveland Museum of Art Open Access programme (CC0).

## by nethsara hettiarachchi - IT25SP - Savonia UAS
