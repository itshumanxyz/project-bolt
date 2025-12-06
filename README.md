# English Listening Practice

A modern, AI-powered web application for practicing English listening skills. The app generates sentences at different difficulty levels, reads them aloud using text-to-speech, and validates user responses with intelligent accuracy checking.

## Features

- **Three Difficulty Levels**: Choose from Beginner (A1-A2), Intermediate (B1-B2), or Advanced (C1-C2)
- **AI-Powered Sentence Generation**: Uses Groq API with fallback to curated sentences
- **Natural Text-to-Speech**: Browser-native Web Speech API for realistic pronunciation
- **Smart Answer Checking**: Levenshtein distance algorithm for accurate validation
- **Visual Feedback**: Highlights differences between user input and correct answers
- **Modern UI**: Clean, responsive design with smooth animations
- **Mobile-First**: Fully responsive across all devices

## Technology Stack

- **Frontend**: React + TypeScript
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **AI**: Groq API (free tier)
- **TTS**: Web Speech API (browser native, completely free)
- **Build Tool**: Vite

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Key (Optional)

The app works out of the box with fallback sentences. For AI-generated sentences:

1. Get a free API key from [Groq Console](https://console.groq.com)
2. Copy `.env.example` to `.env`
3. Add your API key:

```env
VITE_GROQ_API_KEY=your_api_key_here
```

**Note**: If no API key is provided, the app automatically uses curated fallback sentences.

### 3. Run Development Server

```bash
npm run dev
```

### 4. Build for Production

```bash
npm run build
```

## How It Works

1. **Select Level**: Choose your English proficiency level
2. **Listen**: Click play to hear the AI-generated sentence
3. **Type**: Write what you heard in the input field
4. **Check**: Submit your answer for instant feedback
5. **Review**: See highlighted differences and your accuracy score
6. **Practice**: Try a new sentence to continue improving

## Accuracy Scoring

- **100% Match**: Perfect answer
- **85%+ Similarity**: Very close, minor differences
- **Below 85%**: Incorrect, shows the correct answer with highlighted differences

## Browser Requirements

- Modern browser with Web Speech API support (Chrome, Edge, Safari, Firefox)
- JavaScript enabled
- Internet connection (for AI sentence generation)

## License

MIT
