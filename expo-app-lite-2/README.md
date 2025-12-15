# EGO Mobile App

A React Native/Expo mobile application for Tyrian Purple's album "EGO PRE-MIX". This app recreates the TikTok-style vertical video feed experience with an integrated music player, social interactions, and album-centric features.

## Features

- **8-Second Splash Screen**: Immersive intro video with sound
- **Vertical Video Feed**: TikTok-style scrolling experience
- **Custom Audio Player**: 13 MP3 tracks with full controls
  - Play/Pause, Skip Forward/Back
  - Progress bar with seek functionality
  - Shuffle and Repeat modes
  - Volume control
- **Synchronized Lyrics**: Real-time lyrics display synced to playback
- **Social Interactions**: Likes, streams, shares, and comments
- **Favorites & Playlists**: Create and manage your music collections
- **Social Links**: Connect to artist's social media profiles
- **Persistent Storage**: All data saved locally using AsyncStorage

## Project Structure

```
expo-app/
├── app/                    # Expo Router screens
│   ├── _layout.tsx         # Root layout
│   ├── index.tsx           # Splash screen
│   └── home.tsx            # Main video feed
├── assets/                 # Static assets
│   ├── audio/              # MP3 files (13 tracks)
│   └── *.png, *.mp4        # Images and videos
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Header.tsx
│   │   ├── VideoFeed.tsx
│   │   ├── VideoCard.tsx
│   │   ├── AudioPlayerBar.tsx
│   │   ├── Modal.tsx
│   │   ├── TrackListModal.tsx
│   │   ├── CommentsModal.tsx
│   │   ├── FavoritesModal.tsx
│   │   ├── SocialLinksModal.tsx
│   │   └── LyricsModal.tsx
│   ├── data/
│   │   └── lyrics.ts       # Lyrics for all 13 tracks
│   ├── hooks/
│   │   ├── useAudio.ts     # Audio player hook
│   │   └── useStorage.ts   # AsyncStorage hooks
│   ├── services/
│   │   ├── AudioService.ts # expo-av audio management
│   │   └── StorageService.ts
│   └── theme/
│       ├── index.ts        # Theme exports
│       ├── colors.ts       # Yellow/black branding
│       ├── typography.ts   # Font sizes
│       └── spacing.ts      # Layout spacing
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator

### Installation

1. Navigate to the expo-app directory:
   ```bash
   cd expo-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Run on simulator:
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app for physical device

### Building for Production

#### iOS (App Store)
```bash
eas build --platform ios
```

#### Android (Google Play)
```bash
eas build --platform android
```

## Key Technologies

- **Expo SDK 52**: Modern React Native framework
- **expo-router**: File-based navigation
- **expo-av**: Audio/video playback
- **react-native-reanimated**: Smooth animations
- **react-native-gesture-handler**: Touch interactions
- **@react-native-async-storage/async-storage**: Local data persistence
- **@react-native-community/slider**: Audio progress control

## Branding

The app uses a distinctive yellow/black color scheme:
- Primary: #FACC15 (vibrant yellow)
- Background: #000000 (pure black)
- Surface: #0A0A0A (near-black)
- Text: #FFFFFF (white)

## Track List

1. WHO ELSE
2. BABAR
3. COME OUTSIDE
4. GOOD LIFE
5. MONSTER
6. BOMBOCLAT
7. GODZ
8. HEAVENS GATE
9. LYLAT
10. FOLLOW
11. MASSAI JUMP
12. I AIN'T WORRIED
13. MAKE IT OUT

## Publishing

To publish to App Store and Google Play:

1. Create an Expo account: https://expo.dev
2. Install EAS CLI: `npm install -g eas-cli`
3. Configure builds: `eas build:configure`
4. Build for stores: `eas build --platform all`
5. Submit to stores: `eas submit`

For detailed publishing instructions, see: https://docs.expo.dev/submit/introduction/

## License

Proprietary - Tyrian Purple. All rights reserved.
