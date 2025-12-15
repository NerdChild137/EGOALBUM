import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { colors, spacing, fontSizes, borderRadius } from '../theme';
import { Track } from '../services/AudioService';

interface AudioPlayerBarProps {
  currentTrack: Track | null;
  isPlaying: boolean;
  position: number;
  duration: number;
  isShuffleOn: boolean;
  repeatMode: 'off' | 'all' | 'one';
  onPlayPause: () => void;
  onSkipNext: () => void;
  onSkipPrevious: () => void;
  onSeek: (position: number) => void;
  onToggleShuffle: () => void;
  onToggleRepeat: () => void;
  onTrackListPress: () => void;
  onLyricsPress: () => void;
}

export function AudioPlayerBar({
  currentTrack,
  isPlaying,
  position,
  duration,
  isShuffleOn,
  repeatMode,
  onPlayPause,
  onSkipNext,
  onSkipPrevious,
  onSeek,
  onToggleShuffle,
  onToggleRepeat,
  onTrackListPress,
  onLyricsPress,
}: AudioPlayerBarProps) {
  const formatTime = (ms: number): string => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const getRepeatIcon = (): string => {
    switch (repeatMode) {
      case 'one': return 'repeat';
      case 'all': return 'repeat';
      default: return 'repeat';
    }
  };

  return (
    <View style={styles.container} testID="audio-player-bar">
      <View style={styles.trackInfo}>
        <Pressable onPress={onTrackListPress} style={styles.trackButton} testID="button-track-list">
          <Ionicons name="musical-notes" size={20} color={colors.primary} />
        </Pressable>
        <View style={styles.trackDetails}>
          <Text style={styles.trackTitle} numberOfLines={1} testID="text-track-title">
            {currentTrack?.title || 'No track selected'}
          </Text>
          <Text style={styles.trackArtist} numberOfLines={1}>
            {currentTrack?.artist || 'Tyrian Purple'}
          </Text>
        </View>
        <Pressable onPress={onLyricsPress} style={styles.trackButton} testID="button-lyrics">
          <Ionicons name="text" size={20} color={colors.text} />
        </Pressable>
      </View>

      <View style={styles.progressContainer}>
        <Text style={styles.timeText}>{formatTime(position)}</Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={duration || 1}
          value={position}
          onSlidingComplete={onSeek}
          minimumTrackTintColor={colors.primary}
          maximumTrackTintColor={colors.border}
          thumbTintColor={colors.primary}
        />
        <Text style={styles.timeText}>{formatTime(duration)}</Text>
      </View>

      <View style={styles.controls}>
        <Pressable 
          onPress={onToggleShuffle} 
          style={styles.controlButton}
          testID="button-shuffle"
        >
          <Ionicons 
            name="shuffle" 
            size={20} 
            color={isShuffleOn ? colors.primary : colors.textSecondary} 
          />
        </Pressable>

        <Pressable 
          onPress={onSkipPrevious} 
          style={styles.controlButton}
          testID="button-previous"
        >
          <Ionicons name="play-skip-back" size={24} color={colors.text} />
        </Pressable>

        <Pressable 
          onPress={onPlayPause} 
          style={styles.playButton}
          testID="button-play-pause"
        >
          <Ionicons 
            name={isPlaying ? 'pause' : 'play'} 
            size={28} 
            color={colors.background} 
          />
        </Pressable>

        <Pressable 
          onPress={onSkipNext} 
          style={styles.controlButton}
          testID="button-next"
        >
          <Ionicons name="play-skip-forward" size={24} color={colors.text} />
        </Pressable>

        <Pressable 
          onPress={onToggleRepeat} 
          style={styles.controlButton}
          testID="button-repeat"
        >
          <Ionicons 
            name={getRepeatIcon() as any} 
            size={20} 
            color={repeatMode !== 'off' ? colors.primary : colors.textSecondary} 
          />
          {repeatMode === 'one' && (
            <Text style={styles.repeatOneIndicator}>1</Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  trackInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
  },
  trackButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackDetails: {
    flex: 1,
  },
  trackTitle: {
    color: colors.text,
    fontSize: fontSizes.base,
    fontWeight: '600',
  },
  trackArtist: {
    color: colors.textSecondary,
    fontSize: fontSizes.sm,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    marginTop: spacing[2],
  },
  slider: {
    flex: 1,
    height: 40,
  },
  timeText: {
    color: colors.textSecondary,
    fontSize: fontSizes.xs,
    width: 40,
    textAlign: 'center',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[4],
    marginTop: spacing[2],
  },
  controlButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  repeatOneIndicator: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    fontSize: 8,
    color: colors.primary,
    fontWeight: '700',
  },
});
