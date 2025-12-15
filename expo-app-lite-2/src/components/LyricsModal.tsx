import { useRef, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Modal } from './Modal';
import { colors, spacing, fontSizes, borderRadius } from '../theme';
import { albumLyrics } from '../data/lyrics';

interface LyricsModalProps {
  visible: boolean;
  onClose: () => void;
  trackId: number;
  position: number;
  duration: number;
}

export function LyricsModal({ visible, onClose, trackId, position, duration }: LyricsModalProps) {
  const scrollViewRef = useRef<ScrollView>(null);

  const trackLyrics = useMemo(() => {
    return albumLyrics.find(t => t.trackId === trackId);
  }, [trackId]);

  const lines = trackLyrics?.lines || [];
  const lineCount = lines.length;
  const msPerLine = duration > 0 && lineCount > 0 ? duration / lineCount : 3000;
  const currentLineIndex = Math.min(Math.floor(position / msPerLine), lineCount - 1);

  useEffect(() => {
    if (visible && scrollViewRef.current && currentLineIndex >= 0) {
      const lineHeight = 48;
      const offset = Math.max(0, currentLineIndex * lineHeight - 100);
      scrollViewRef.current.scrollTo({ y: offset, animated: true });
    }
  }, [currentLineIndex, visible]);

  return (
    <Modal visible={visible} onClose={onClose} testID="lyrics-modal">
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>{trackLyrics?.title || 'Lyrics'}</Text>
            <Text style={styles.subtitle}>Tyrian Purple</Text>
          </View>
          <Pressable onPress={onClose} style={styles.closeButton} testID="button-close-lyrics">
            <Ionicons name="close" size={24} color={colors.text} />
          </Pressable>
        </View>

        {lines.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="text" size={48} color={colors.textMuted} />
            <Text style={styles.emptyText}>No lyrics available</Text>
          </View>
        ) : (
          <ScrollView
            ref={scrollViewRef}
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.lyricsContent}
          >
            {lines.map((line, index) => (
              <Text
                key={index}
                style={[
                  styles.lyricLine,
                  index === currentLineIndex && styles.activeLine,
                  line.isAdlib && styles.adlibLine,
                  index < currentLineIndex && styles.pastLine,
                ]}
                testID={`lyric-line-${index}`}
              >
                {line.text}
              </Text>
            ))}
          </ScrollView>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    color: colors.text,
    fontSize: fontSizes.lg,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: fontSizes.sm,
    marginTop: 2,
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  lyricsContent: {
    padding: spacing[4],
    paddingBottom: spacing[8],
  },
  lyricLine: {
    color: colors.textSecondary,
    fontSize: fontSizes.lg,
    lineHeight: 48,
    textAlign: 'center',
  },
  activeLine: {
    color: colors.primary,
    fontWeight: '700',
    transform: [{ scale: 1.05 }],
  },
  adlibLine: {
    fontStyle: 'italic',
    opacity: 0.7,
  },
  pastLine: {
    opacity: 0.5,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing[8],
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: fontSizes.base,
    marginTop: spacing[4],
  },
});
