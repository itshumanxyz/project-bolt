import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import * as Speech from 'expo-speech';
import LevelSelector from './src/components/LevelSelector';
import AudioPlayer from './src/components/AudioPlayer';
import ResultDisplay from './src/components/ResultDisplay';
import { Level, generateSentence } from './src/services/sentenceGenerator';
import { checkAnswer } from './src/utils/levenshtein';

const { width } = Dimensions.get('window');

export default function App() {
  const [selectedLevel, setSelectedLevel] = useState<Level>('A1-A2');
  const [currentSentence, setCurrentSentence] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [result, setResult] = useState<{
    status: 'correct' | 'close' | 'incorrect';
    message: string;
    similarity: number;
    userAnswer: string;
  } | null>(null);

  useEffect(() => {
    generateNewSentence();
  }, []);

  const generateNewSentence = async () => {
    setIsGenerating(true);
    setResult(null);
    setHasPlayed(false);

    try {
      const sentence = await generateSentence(selectedLevel);
      setCurrentSentence(sentence);
    } catch (error) {
      console.error('Error generating sentence:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePlay = async () => {
    if (!currentSentence) {
      await generateNewSentence();
      return;
    }

    setIsPlaying(true);
    try {
      await Speech.speak(currentSentence, {
        language: 'en-US',
        rate: 0.9,
      });
      setHasPlayed(true);
    } catch (error) {
      console.error('Error playing audio:', error);
    } finally {
      setIsPlaying(false);
    }
  };

  const handleReplay = async () => {
    setIsPlaying(true);
    try {
      await Speech.speak(currentSentence, {
        language: 'en-US',
        rate: 0.9,
      });
    } catch (error) {
      console.error('Error playing audio:', error);
    } finally {
      setIsPlaying(false);
    }
  };

  const handleSubmitAnswer = () => {
    if (!userAnswer.trim()) return;

    const checkResult = checkAnswer(userAnswer, currentSentence);
    setResult({
      ...checkResult,
      userAnswer,
    });
  };

  const handleLevelChange = (level: Level) => {
    setSelectedLevel(level);
    setCurrentSentence('');
    setResult(null);
    setHasPlayed(false);
    setUserAnswer('');
  };

  const handleNewQuestion = () => {
    setResult(null);
    setHasPlayed(false);
    setUserAnswer('');
    generateNewSentence();
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>English Listening</Text>
          <Text style={styles.headerSubtitle}>
            Improve your listening skills
          </Text>
        </View>

        {/* Main Card */}
        <View style={styles.card}>
          {/* Level Selector */}
          <LevelSelector
            selectedLevel={selectedLevel}
            onLevelChange={handleLevelChange}
            disabled={isGenerating || isPlaying}
          />

          {/* Divider */}
          <View style={styles.divider} />

          {/* Audio Player */}
          <AudioPlayer
            onPlay={handlePlay}
            onReplay={handleReplay}
            isPlaying={isPlaying}
            isLoading={isGenerating}
            hasPlayed={hasPlayed}
          />

          {/* Divider */}
          <View style={styles.divider} />

          {/* Answer Input */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Type What You Heard</Text>
            <TextInput
              style={[
                styles.textInput,
                {
                  opacity:
                    hasPlayed && !isPlaying && !isGenerating ? 1 : 0.5,
                },
              ]}
              placeholder="Type your answer here..."
              placeholderTextColor="#999"
              value={userAnswer}
              onChangeText={setUserAnswer}
              editable={hasPlayed && !isPlaying && !isGenerating && !result}
              multiline
            />
            <TouchableOpacity
              style={[
                styles.submitButton,
                {
                  opacity:
                    hasPlayed &&
                    !isPlaying &&
                    !isGenerating &&
                    !result &&
                    userAnswer.trim()
                      ? 1
                      : 0.5,
                },
              ]}
              onPress={handleSubmitAnswer}
              disabled={
                !hasPlayed ||
                isPlaying ||
                isGenerating ||
                result !== null ||
                !userAnswer.trim()
              }
            >
              <Text style={styles.submitButtonText}>Submit Answer</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Result Display */}
        {result && (
          <View style={styles.resultCard}>
            <ResultDisplay
              status={result.status}
              message={result.message}
              correctAnswer={currentSentence}
              userAnswer={result.userAnswer}
              similarity={result.similarity}
            />

            <TouchableOpacity
              style={styles.newButton}
              onPress={handleNewQuestion}
              disabled={isGenerating}
            >
              <Text style={styles.newButtonText}>Try New Sentence</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6b7280',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 20,
  },
  inputSection: {
    width: '100%',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  textInput: {
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
    minHeight: 100,
    maxHeight: 150,
    marginBottom: 16,
    backgroundColor: '#ffffff',
  },
  submitButton: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultCard: {
    marginBottom: 16,
  },
  newButton: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 16,
  },
  newButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
