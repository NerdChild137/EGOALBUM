import { View, Text, StyleSheet, Pressable, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Modal } from './Modal';
import { colors, spacing, fontSizes, borderRadius } from '../theme';
import { Track } from '../services/AudioService';

interface TrackListModalProps {
  visible: boolean;
  onClose: () => void;
  tracks: Track[];
  currentTrackIndex: number;
  onTrackSelect: (index: number) => void;
}

export function TrackListModal({
  visible,
  onClose,
  tracks,
  currentTrackIndex,
  onTrackSelect,
}: TrackListModalProps) {
  const renderTrack = ({ item, index }: { item: Track; index: number }) => {
    const isCurrentTrack = index === currentTrackIndex;

    return (
      <Pressable
        style={[styles.trackItem, isCurrentTrack && styles.activeTrack]}
        onPress={() => onTrackSelect(index)}
        testID={`track-item-${item.id}`}
      >
        <Text style={styles.trackNumber}>{index + 1}</Text>
        <View style={styles.trackInfo}>
          <Text style={[styles.trackTitle, isCurrentTrack && styles.activeText]}>
            {item.title}
          </Text>
          <Text style={styles.trackArtist}>{item.artist}</Text>
        </View>
        {isCurrentTrack && (
          <Ionicons name="volume-high" size={20} color={colors.primary} />
        )}
      </Pressable>
    );
  };

  return (
    <Modal visible={visible} onClose={onClose} testID="track-list-modal">
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>EGO PRE-MIX</Text>
          <Pressable onPress={onClose} style={styles.closeButton} testID="button-close-tracklist">
            <Ionicons name="close" size={24} color={colors.text} />
          </Pressable>
        </View>

        <FlatList
          data={tracks}
          renderItem={renderTrack}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    maxHeight: '80%',
    paddingBottom: spacing[4],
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
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    padding: spacing[4],
  },
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing[3],
    borderRadius: borderRadius.md,
    marginBottom: spacing[2],
  },
  activeTrack: {
    backgroundColor: 'rgba(250, 204, 21, 0.1)',
  },
  trackNumber: {
    width: 24,
    color: colors.textSecondary,
    fontSize: fontSizes.sm,
  },
  trackInfo: {
    flex: 1,
    marginLeft: spacing[3],
  },
  trackTitle: {
    color: colors.text,
    fontSize: fontSizes.base,
    fontWeight: '500',
  },
  activeText: {
    color: colors.primary,
  },
  trackArtist: {
    color: colors.textSecondary,
    fontSize: fontSizes.sm,
    marginTop: 2,
  },
});
