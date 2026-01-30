# Mobile Learning App

This is a React Native application built with Expo, demonstrating a Video Learning Module with interactive interruptions and an Offline Games Module.

## Features

### 1. Video Learning Module
- **Topic Selection**: Choose from a list of learning topics.
- **Video Playback**: Plays video using `expo-av`.
- **Interactive Activities**: Pauses video every 60 seconds (1 minute) to present a mandatory activity modal.
- **Resume Logic**: Video only resumes after the activity is completed.

### 2. Games Module (Offline Support)
- **Games List**: Browse available HTML5 games.
- **Download Manager**: Downloads game assets (HTML/JS) from a remote server to local storage (`FileSystem.documentDirectory`).
- **Offline Playback**: Plays downloaded games using `react-native-webview` from the local file system, working even without internet.
- **Persistence**: Tracks which games are downloaded.

## Architecture

The project follows a **Feature-based Clean Architecture**:

```
src/
  features/           # Distinct feature modules
    video/
      components/     # UI Components (ActivityModal)
      screens/        # Screens (TopicList, VideoPlayer)
    games/
      screens/        # Screens (GamesList, GamePlayer)
      services/       # Business Logic (Download, FileSystem)
  navigation/         # Navigation configuration
  components/         # Shared components
  utils/              # Helper functions
```

### Key Decisions
- **Expo**: Chosen for rapid development, easy dependency management, and ability to handle filesystem/video easily.
- **File System**: Used `expo-file-system` to download and store game files locally for true offline support.
- **WebView**: Used `react-native-webview` to render HTML5 games, providing a sandbox for game logic.
- **State Management**: Used React `useState` and `useEffect` hooks. For a larger app, I would use Context or Redux/Zustand, but local state was sufficient and cleaner for this scope.

## Setup & Running

**Prerequisites**: Node.js, npm/yarn.

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run the App**
   ```bash
   npx expo start
   ```
   - Press `a` for Android emulator.
   - Press `i` for iOS simulator.
   - Scan QR code with Expo Go.

## Building APK (Android)

To generate a standalone APK:

1. **Install EAS CLI** (if not already)
   ```bash
   npm install -g eas-cli
   ```

2. **Configure Build**
   ```bash
   eas build:configure
   ```

3. **Build**
   ```bash
   eas build -p android --profile preview
   ```
   Or for local build (requires Android Studio/SDK):
   ```bash
   npx expo run:android --variant release
   ```

## Assumptions
- "Dummy Games" are simple HTML files downloaded from a public URL.
- One activity per minute logic resets the timer or tracks minute marks (1:00, 2:00, etc.).
# Learning-intergration-for-education-
