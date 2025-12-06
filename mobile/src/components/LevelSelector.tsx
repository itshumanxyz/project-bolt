import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Level } from '../services/sentenceGenerator';

interface LevelSelectorProps {
  selectedLevel: Level;
  onLevelChange: (level: Level) => void;
  disabled?: boolean;
}

const LevelSelector: React.FC<LevelSelectorProps> = ({
  selectedLevel,
  onLevelChange,
  disabled,
}) => {
  const levels: Array<{ value: Level; label: string; description: string }> = [
    {
      value: 'A1-A2',
      label: 'Beginner',
      description: 'Basic vocabulary',
    },
    {
      value: 'B1-B2',
      label: 'Intermediate',
      description: 'Complex grammar',
    },
    {
      value: 'C1-C2',
      label: 'Advanced',
      description: 'Sophisticated',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Select Your Level</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scrollView}
      >
        <View style={styles.buttonsContainer}>
          {levels.map((level) => (
            <TouchableOpacity
              key={level.value}
              style={[
                styles.button,
                selectedLevel === level.value && styles.buttonActive,
                disabled && styles.buttonDisabled,
              ]}
              onPress={() => onLevelChange(level.value)}
              disabled={disabled}
            >
              <Text
                style={[
                  styles.buttonLabel,
                  selectedLevel === level.value && styles.buttonLabelActive,
                ]}
              >
                {level.label}
              </Text>
              <Text
                style={[
                  styles.buttonDescription,
                  selectedLevel === level.value &&
                    styles.buttonDescriptionActive,
                ]}
              >
                {level.description}
              </Text>
              <Text style={styles.buttonLevel}>{level.value}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  scrollView: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    minWidth: 100,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    backgroundColor: '#ffffff',
    marginRight: 4,
  },
  buttonActive: {
    borderColor: '#2563eb',
    backgroundColor: '#eff6ff',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  buttonLabelActive: {
    color: '#1e40af',
  },
  buttonDescription: {
    fontSize: 11,
    color: '#6b7280',
    marginBottom: 4,
  },
  buttonDescriptionActive: {
    color: '#2563eb',
  },
  buttonLevel: {
    fontSize: 10,
    color: '#9ca3af',
    fontWeight: '500',
  },
});

export default LevelSelector;
