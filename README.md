# Expo Go Boilerplate

A clean, production-ready React Native starter using **Expo Router** with file-based routing, TypeScript, and dark mode support.

## Stack

- [Expo SDK 51](https://docs.expo.dev/) — managed workflow
- [Expo Router v3](https://expo.github.io/router) — file-based routing
- [React Native 0.74](https://reactnative.dev)
- TypeScript — strict mode enabled
- Dark mode — automatic via `useColorScheme`

## Project Structure

```
├── app/
│   ├── _layout.tsx          # Root layout (Stack navigator)
│   ├── +not-found.tsx       # 404 screen
│   └── (tabs)/
│       ├── _layout.tsx      # Tab bar configuration
│       ├── index.tsx        # Home tab
│       ├── explore.tsx      # Explore tab
│       └── settings.tsx     # Settings tab
├── components/
│   ├── TabBarIcon.tsx       # Ionicons wrapper for tab bar
│   ├── ThemedText.tsx       # Text with variant + theme support
│   └── ThemedView.tsx       # View with theme-aware background
├── constants/
│   └── Colors.ts            # Light & dark color tokens
├── hooks/
│   ├── useColorScheme.ts    # System color scheme hook
│   └── useThemeColor.ts     # Pick a color from the theme
└── assets/                  # App icons, splash screen
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the dev server

```bash
npx expo start
```

### 3. Open in Expo Go

- Scan the QR code with the **Expo Go** app (iOS / Android)
- Or press `i` for iOS Simulator, `a` for Android Emulator

## Adding a New Screen

Create a file inside `app/` and it becomes a route automatically:

```tsx
// app/profile.tsx  →  navigates to /profile
import { View, Text } from 'react-native';

export default function ProfileScreen() {
  return (
    <View>
      <Text>Profile</Text>
    </View>
  );
}
```

## Adding a New Tab

1. Add a file inside `app/(tabs)/`
2. Register it in `app/(tabs)/_layout.tsx` with a `<Tabs.Screen>` entry

## Environment Variables

Create a `.env.local` file at the root:

```env
EXPO_PUBLIC_API_URL=https://your-api.com
```

Access it in code via `process.env.EXPO_PUBLIC_API_URL`.

> Only variables prefixed with `EXPO_PUBLIC_` are available in the client bundle.

## Building for Production

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure your project
eas build:configure

# Build for iOS or Android
eas build --platform ios
eas build --platform android
```
