import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { highlightDifferences } from '../utils/levenshtein';

interface ResultDisplayProps {
  status: 'correct' | 'close' | 'incorrect';
  message: string;
  correctAnswer: string;
  userAnswer?: string;
  similarity: number;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({
  status,
  message,
  correctAnswer,
  userAnswer,
  similarity,
}) => {
  const statusConfig = {
    correct: {
      icon: '✓',
      bgColor: '#dcfce7',
      borderColor: '#86efac',
      textColor: '#166534',
      iconColor: '#22c55e',
    },
    close: {
      icon: '⚠',
      bgColor: '#fef3c7',
      borderColor: '#fcd34d',
      textColor: '#92400e',
      iconColor: '#fbbf24',
    },
    incorrect: {
      icon: '✕',
      bgColor: '#fee2e2',
      borderColor: '#fca5a5',
      textColor: '#7f1d1d',
      iconColor: '#ef4444',
    },
  };

  const config = statusConfig[status];
  const highlightedWords = userAnswer
    ? highlightDifferences(userAnswer, correctAnswer)
    : [];

  return (
    <ScrollView
      style={[
        styles.container,
        {
          backgroundColor: config.bgColor,
          borderColor: config.borderColor,
        },
      ]}
      scrollEnabled={false}
    >
      <View style={styles.header}>
        <Text
          style={[
            styles.icon,
            {
              color: config.iconColor,
            },
          ]}
        >
          {config.icon}
        </Text>
        <View style={styles.headerText}>
          <Text
            style={[
              styles.title,
              {
                color: config.textColor,
              },
            ]}
          >
            {message}
          </Text>
          <Text
            style={[
              styles.accuracy,
              {
                color: config.textColor,
              },
            ]}
          >
            Accuracy: {similarity.toFixed(1)}%
          </Text>
        </View>
      </View>

      {status !== 'correct' && (
        <View style={styles.content}>
          <Text
            style={[
              styles.label,
              {
                color: config.textColor,
              },
            ]}
          >
            Correct Answer:
          </Text>
          <View style={styles.answerBox}>
            <View style={styles.wordContainer}>
              {highlightedWords.map((word, index) => (
                <View key={index} style={styles.wordWrapper}>
                  <Text
                    style={
                      word.isCorrect
                        ? styles.correctWord
                        : styles.incorrectWord
                    }
                  >
                    {word.word}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {userAnswer && (
            <>
              <Text
                style={[
                  styles.label,
                  {
                    color: config.textColor,
                    marginTop: 12,
                  },
                ]}
              >
                Your Answer:
              </Text>
              <View style={styles.userAnswerBox}>
                <Text style={styles.userAnswerText}>{userAnswer}</Text>
              </View>
            </>
          )}
        </View>
      )}

      {status === 'correct' && (
        <View style={styles.content}>
          <View style={styles.answerBox}>
            <Text style={styles.correctAnswerText}>{correctAnswer}</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  icon: {
    fontSize: 24,
    marginRight: 12,
    marginTop: 2,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  accuracy: {
    fontSize: 14,
    fontWeight: '500',
  },
  content: {
    width: '100%',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },
  answerBox: {
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  wordContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  wordWrapper: {
    marginBottom: 4,
  },
  correctWord: {
    fontSize: 15,
    color: '#059669',
    fontWeight: '500',
  },
  incorrectWord: {
    fontSize: 15,
    color: '#dc2626',
    fontWeight: '600',
    backgroundColor: '#fee2e2',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: 'hidden',
  },
  userAnswerBox: {
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  userAnswerText: {
    fontSize: 15,
    color: '#6b7280',
  },
  correctAnswerText: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
  },
});

export default ResultDisplay;
