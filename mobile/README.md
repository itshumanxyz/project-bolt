# English Listening Practice - Mobile App

A React Native + Expo application for Android that helps users practice English listening with AI-powered sentence generation and intelligent accuracy checking.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on Android
# - Press 'a' in terminal, or
# - Scan QR code with Expo app on your phone
```

## Build for Android

```bash
# Install EAS CLI (one time)
npm install -g eas-cli

# Login (create free account at expo.dev)
eas login

# Build APK
npm run build:android
```

## Configuration

Copy `.env.example` to `.env` and add your Groq API key:

```env
GROQ_API_KEY=your_key_here
```

Without an API key, the app uses built-in fallback sentences.

## Features

- Beginner, Intermediate, and Advanced listening exercises
- Real-time text-to-speech with native Android engine
- Smart answer validation using Levenshtein distance
- Offline support with curated fallback sentences
- Beautiful, responsive mobile UI

## App Structure

- `app.tsx` - Main application component
- `src/components/` - Reusable UI components
- `src/services/` - Business logic (AI, TTS)
- `src/utils/` - Helper functions (validation)

See `SETUP_GUIDE.md` for detailed setup and troubleshooting.
