# English Listening Practice - Android Mobile App

A native Android application for practicing English listening skills with AI-powered sentence generation and real-time feedback.

## Features

- **Three Difficulty Levels**: Beginner, Intermediate, and Advanced
- **AI Sentence Generation**: Powered by Groq API with fallback sentences
- **Native Speech Synthesis**: Uses Android's native Text-to-Speech engine
- **Smart Answer Validation**: Levenshtein distance algorithm for accuracy checking
- **Modern Mobile UI**: Optimized for Android phones and tablets
- **Offline Support**: Works without internet (uses fallback sentences)

## System Requirements

- Android 8.0 or higher
- Node.js 16+ (for development)
- npm or yarn

## Setup Instructions

### 1. Install Dependencies

```bash
cd mobile
npm install
```

### 2. Configure API Key (Optional)

For AI-generated sentences:

1. Get a free API key from [Groq Console](https://console.groq.com)
2. Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

3. Add your API key:

```env
GROQ_API_KEY=your_api_key_here
```

**Note**: The app works perfectly without an API key - it uses curated fallback sentences.

### 3. Run on Android Device/Emulator

```bash
# Start Expo dev server
npm start

# Press 'a' to open on Android emulator or scan QR code with Android phone
```

### 4. Build APK for Production

#### Option A: Using Expo (Recommended)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo account (create free account at https://expo.dev)
eas login

# Build for Android
npm run build:android
```

#### Option B: Manual APK Generation

```bash
npm run prebuild
# Follow prompts to configure Android build
npm run build:android-preview
```

## How to Use

1. **Select Difficulty**: Choose between Beginner, Intermediate, or Advanced levels
2. **Listen**: Tap the play button to hear the sentence
3. **Type Answer**: Write what you heard in the text field
4. **Submit**: Tap "Submit Answer" to check your response
5. **Review**: See your accuracy score and highlighted differences
6. **Practice**: Tap "Try New Sentence" to continue learning

## Accuracy Scoring

- **100%**: Perfect match
- **85%+**: Very close (shows differences)
- **<85%**: Incorrect (shows correct answer)

## Troubleshooting

### App Won't Start

```bash
# Clear cache and reinstall
npm run prebuild --clean
npm install
npm start
```

### Audio Not Working

- Ensure speaker is unmuted
- Check device volume settings
- Verify text-to-speech engine is installed on Android

### Groq API Errors

- Verify API key is correct in `.env`
- Check internet connection
- Ensure Groq account has active API quota

## File Structure

```
mobile/
├── app.tsx                      # Main app component
├── app.json                     # Expo configuration
├── package.json                 # Dependencies
├── tsconfig.json               # TypeScript config
├── src/
│   ├── components/
│   │   ├── LevelSelector.tsx   # Level selection UI
│   │   ├── AudioPlayer.tsx     # Audio player UI
│   │   └── ResultDisplay.tsx   # Result feedback UI
│   ├── services/
│   │   └── sentenceGenerator.ts # AI & fallback sentences
│   └── utils/
│       └── levenshtein.ts      # Answer validation
├── .env.example                # Environment template
└── SETUP_GUIDE.md             # This file
```

## Technologies Used

- **React Native**: Cross-platform mobile framework
- **Expo**: Development platform for React Native
- **Expo Speech**: Native text-to-speech
- **TypeScript**: Type-safe JavaScript
- **Groq API**: AI-powered sentence generation

## Notes

- The app uses React Native's native APIs for optimal performance
- All TTS is handled by Android's built-in text-to-speech engine
- Fallback sentences ensure the app works offline
- Data is stored locally on device (no cloud sync)

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review Expo documentation: https://docs.expo.dev
3. Check Groq API documentation: https://console.groq.com/docs
