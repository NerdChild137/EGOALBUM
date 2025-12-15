import { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Pressable, 
  FlatList,
  TextInput 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Modal } from './Modal';
import { colors, spacing, fontSizes, borderRadius } from '../theme';
import { useFavorites, usePlaylists } from '../hooks/useStorage';
import { Track } from '../services/AudioService';

interface FavoritesModalProps {
  visible: boolean;
  onClose: () => void;
  tracks: Track[];
  currentTrackIndex: number;
  onPlayTrack: (index: number) => void;
}

export function FavoritesModal({
  visible,
  onClose,
  tracks,
  currentTrackIndex,
  onPlayTrack,
}: FavoritesModalProps) {
  const [activeTab, setActiveTab] = useState<'favorites' | 'playlists'>('favorites');
  const [showCreatePlaylist, setShowCreatePlaylist] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { playlists, createPlaylist, deletePlaylist, addTrackToPlaylist } = usePlaylists();

  const favoriteTracks = tracks.filter(t => isFavorite(t.id));

  const handleCreatePlaylist = async () => {
    if (!newPlaylistName.trim()) return;
    await createPlaylist(newPlaylistName.trim());
    setNewPlaylistName('');
    setShowCreatePlaylist(false);
  };

  const renderTrack = ({ item, index }: { item: Track; index: number }) => {
    const trackIndex = tracks.findIndex(t => t.id === item.id);
    const isPlaying = trackIndex === currentTrackIndex;

    return (
      <View style={styles.trackItem}>
        <Pressable 
          style={styles.trackContent}
          onPress={() => onPlayTrack(trackIndex)}
          testID={`track-${item.id}`}
        >
          <Ionicons 
            name={isPlaying ? 'pause' : 'play'} 
            size={20} 
            color={isPlaying ? colors.primary : colors.text} 
          />
          <View style={styles.trackInfo}>
            <Text style={[styles.trackTitle, isPlaying && styles.activeText]}>
              {item.title}
            </Text>
            <Text style={styles.trackArtist}>{item.artist}</Text>
          </View>
        </Pressable>
        
        <Pressable 
          onPress={() => toggleFavorite(item.id)}
          style={styles.favoriteButton}
          testID={`button-favorite-${item.id}`}
        >
          <Ionicons 
            name={isFavorite(item.id) ? 'heart' : 'heart-outline'} 
            size={20} 
            color={isFavorite(item.id) ? colors.heart : colors.textSecondary} 
          />
        </Pressable>
      </View>
    );
  };

  return (
    <Modal visible={visible} onClose={onClose} position="right" testID="favorites-modal">
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Your Music</Text>
          <Pressable onPress={onClose} style={styles.closeButton} testID="button-close-favorites">
            <Ionicons name="close" size={24} color={colors.text} />
          </Pressable>
        </View>

        <View style={styles.tabs}>
          <Pressable
            style={[styles.tab, activeTab === 'favorites' && styles.activeTab]}
            onPress={() => setActiveTab('favorites')}
            testID="tab-favorites"
          >
            <Ionicons name="heart" size={16} color={activeTab === 'favorites' ? colors.primary : colors.textSecondary} />
            <Text style={[styles.tabText, activeTab === 'favorites' && styles.activeTabText]}>
              Favorites ({favoriteTracks.length})
            </Text>
          </Pressable>
          
          <Pressable
            style={[styles.tab, activeTab === 'playlists' && styles.activeTab]}
            onPress={() => setActiveTab('playlists')}
            testID="tab-playlists"
          >
            <Ionicons name="list" size={16} color={activeTab === 'playlists' ? colors.primary : colors.textSecondary} />
            <Text style={[styles.tabText, activeTab === 'playlists' && styles.activeTabText]}>
              Playlists ({playlists.length})
            </Text>
          </Pressable>
        </View>

        {activeTab === 'favorites' && (
          <>
            {favoriteTracks.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="heart-outline" size={48} color={colors.textMuted} />
                <Text style={styles.emptyText}>No favorites yet</Text>
                <Text style={styles.emptySubtext}>Tap the heart on any track to add it here</Text>
              </View>
            ) : (
              <FlatList
                data={favoriteTracks}
                renderItem={renderTrack}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.list}
              />
            )}

            <View style={styles.allTracksSection}>
              <Text style={styles.sectionTitle}>All Tracks</Text>
              <FlatList
                data={tracks}
                renderItem={renderTrack}
                keyExtractor={(item) => `all-${item.id}`}
                showsVerticalScrollIndicator={false}
              />
            </View>
          </>
        )}

        {activeTab === 'playlists' && (
          <View style={styles.playlistsContent}>
            <Pressable
              style={styles.createPlaylistButton}
              onPress={() => setShowCreatePlaylist(true)}
              testID="button-create-playlist"
            >
              <Ionicons name="add" size={20} color={colors.background} />
              <Text style={styles.createPlaylistText}>Create New Playlist</Text>
            </Pressable>

            {showCreatePlaylist && (
              <View style={styles.createPlaylistForm}>
                <TextInput
                  style={styles.playlistInput}
                  placeholder="Playlist name..."
                  placeholderTextColor={colors.textMuted}
                  value={newPlaylistName}
                  onChangeText={setNewPlaylistName}
                  testID="input-playlist-name"
                />
                <View style={styles.createPlaylistActions}>
                  <Pressable
                    style={styles.createButton}
                    onPress={handleCreatePlaylist}
                    testID="button-save-playlist"
                  >
                    <Text style={styles.createButtonText}>Create</Text>
                  </Pressable>
                  <Pressable
                    style={styles.cancelButton}
                    onPress={() => { setShowCreatePlaylist(false); setNewPlaylistName(''); }}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </Pressable>
                </View>
              </View>
            )}

            {playlists.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="list" size={48} color={colors.textMuted} />
                <Text style={styles.emptyText}>No playlists yet</Text>
                <Text style={styles.emptySubtext}>Create one to organize your favorite tracks</Text>
              </View>
            ) : (
              <FlatList
                data={playlists}
                renderItem={({ item }) => (
                  <View style={styles.playlistItem} testID={`playlist-${item.id}`}>
                    <View style={styles.playlistInfo}>
                      <Text style={styles.playlistName}>{item.name}</Text>
                      <Text style={styles.playlistCount}>{item.trackIds.length} tracks</Text>
                    </View>
                    <Pressable
                      onPress={() => deletePlaylist(item.id)}
                      testID={`button-delete-playlist-${item.id}`}
                    >
                      <Ionicons name="trash-outline" size={20} color={colors.textSecondary} />
                    </Pressable>
                  </View>
                )}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.list}
              />
            )}
          </View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[2],
    paddingVertical: spacing[3],
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  tabText: {
    color: colors.textSecondary,
    fontSize: fontSizes.sm,
  },
  activeTabText: {
    color: colors.primary,
  },
  list: {
    padding: spacing[4],
  },
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing[3],
    backgroundColor: colors.surfaceLight,
    borderRadius: borderRadius.md,
    marginBottom: spacing[2],
  },
  trackContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
  },
  trackInfo: {
    flex: 1,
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
  favoriteButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing[8],
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: fontSizes.base,
    marginTop: spacing[4],
  },
  emptySubtext: {
    color: colors.textMuted,
    fontSize: fontSizes.sm,
    marginTop: spacing[1],
    textAlign: 'center',
  },
  allTracksSection: {
    flex: 1,
    padding: spacing[4],
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: fontSizes.base,
    fontWeight: '600',
    marginBottom: spacing[3],
  },
  playlistsContent: {
    flex: 1,
    padding: spacing[4],
  },
  createPlaylistButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[2],
    backgroundColor: colors.primary,
    padding: spacing[3],
    borderRadius: borderRadius.lg,
    marginBottom: spacing[4],
  },
  createPlaylistText: {
    color: colors.background,
    fontSize: fontSizes.base,
    fontWeight: '600',
  },
  createPlaylistForm: {
    backgroundColor: colors.surfaceLight,
    padding: spacing[3],
    borderRadius: borderRadius.lg,
    marginBottom: spacing[4],
  },
  playlistInput: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    padding: spacing[3],
    color: colors.text,
    marginBottom: spacing[3],
  },
  createPlaylistActions: {
    flexDirection: 'row',
    gap: spacing[2],
  },
  createButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[4],
    borderRadius: borderRadius.md,
  },
  createButtonText: {
    color: colors.background,
    fontWeight: '600',
  },
  cancelButton: {
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[4],
  },
  cancelButtonText: {
    color: colors.textSecondary,
  },
  playlistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing[3],
    backgroundColor: colors.surfaceLight,
    borderRadius: borderRadius.md,
    marginBottom: spacing[2],
  },
  playlistInfo: {
    flex: 1,
  },
  playlistName: {
    color: colors.text,
    fontSize: fontSizes.base,
    fontWeight: '500',
  },
  playlistCount: {
    color: colors.textSecondary,
    fontSize: fontSizes.xs,
    marginTop: 2,
  },
});
