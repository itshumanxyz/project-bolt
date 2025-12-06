import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

interface AudioPlayerProps {
  onPlay: () => void;
  onReplay: () => void;
  isPlaying: boolean;
  isLoading: boolean;
  hasPlayed: boolean;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({
  onPlay,
  onReplay,
  isPlaying,
  isLoading,
  hasPlayed,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🎧 Listen Carefully</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.playButton,
            (isLoading || isPlaying) && styles.playButtonDisabled,
          ]}
          onPress={onPlay}
          disabled={isLoading || isPlaying}
        >
          {isLoading ? (
            <ActivityIndicator size="large" color="#ffffff" />
          ) : isPlaying ? (
            <View style={styles.animationBars}>
              <View style={[styles.bar, styles.bar1]} />
              <View style={[styles.bar, styles.bar2]} />
              <View style={[styles.bar, styles.bar3]} />
            </View>
          ) : (
            <Text style={styles.playIcon}>▶</Text>
          )}
        </TouchableOpacity>

        {hasPlayed && (
          <TouchableOpacity
            style={[
              styles.replayButton,
              (isLoading || isPlaying) && styles.replayButtonDisabled,
            ]}
            onPress={onReplay}
            disabled={isLoading || isPlaying}
          >
            <Text style={styles.replayIcon}>↻</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.statusText}>
        {isPlaying
          ? 'Playing audio...'
          : hasPlayed
          ? 'Click replay to listen again'
          : 'Click play to start'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 16,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  playButtonDisabled: {
    backgroundColor: '#d1d5db',
    opacity: 0.5,
  },
  playIcon: {
    fontSize: 32,
    color: '#ffffff',
    marginLeft: 4,
  },
  animationBars: {
    flexDirection: 'row',
    gap: 4,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  bar: {
    width: 4,
    borderRadius: 2,
    backgroundColor: '#ffffff',
  },
  bar1: {
    height: 24,
  },
  bar2: {
    height: 32,
  },
  bar3: {
    height: 24,
  },
  replayButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  replayButtonDisabled: {
    opacity: 0.5,
  },
  replayIcon: {
    fontSize: 24,
    color: '#2563eb',
    fontWeight: '600',
  },
  statusText: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 8,
  },
});

export default AudioPlayer;
