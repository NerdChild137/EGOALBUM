import { useState, useCallback } from 'react';
import { View, StyleSheet, Dimensions, SafeAreaView } from 'react-native';
import { colors } from '../src/theme';
import { Header } from '../src/components/Header';
import { VideoFeed } from '../src/components/VideoFeed';
import { AudioPlayerBar } from '../src/components/AudioPlayerBar';
import { TrackListModal } from '../src/components/TrackListModal';
import { CommentsModal } from '../src/components/CommentsModal';
import { FavoritesModal } from '../src/components/FavoritesModal';
import { SocialLinksModal } from '../src/components/SocialLinksModal';
import { LyricsModal } from '../src/components/LyricsModal';
import { useAudio } from '../src/hooks/useAudio';

const { height } = Dimensions.get('window');

export default function HomeScreen() {
  const [showTrackList, setShowTrackList] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showSocialLinks, setShowSocialLinks] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);
  const [activePostId, setActivePostId] = useState<string>('1');

  const audio = useAudio();

  const handleComment = useCallback((postId: string) => {
    setActivePostId(postId);
    setShowComments(true);
  }, []);

  const handleTrackSelect = useCallback((index: number) => {
    audio.playTrack(index);
    setShowTrackList(false);
  }, [audio]);

  return (
    <SafeAreaView style={styles.container}>
      <Header
        onSocialClick={() => setShowSocialLinks(true)}
        onFavoritesClick={() => setShowFavorites(true)}
      />

      <View style={styles.feedContainer}>
        <VideoFeed
          currentTrackIndex={audio.currentTrackIndex}
          onComment={handleComment}
        />
      </View>

      <AudioPlayerBar
        currentTrack={audio.currentTrack}
        isPlaying={audio.isPlaying}
        position={audio.position}
        duration={audio.duration}
        isShuffleOn={audio.isShuffleOn}
        repeatMode={audio.repeatMode}
        onPlayPause={audio.togglePlayPause}
        onSkipNext={audio.skipNext}
        onSkipPrevious={audio.skipPrevious}
        onSeek={audio.seek}
        onToggleShuffle={audio.toggleShuffle}
        onToggleRepeat={audio.toggleRepeat}
        onTrackListPress={() => setShowTrackList(true)}
        onLyricsPress={() => setShowLyrics(true)}
      />

      <TrackListModal
        visible={showTrackList}
        onClose={() => setShowTrackList(false)}
        tracks={audio.tracks}
        currentTrackIndex={audio.currentTrackIndex}
        onTrackSelect={handleTrackSelect}
      />

      <CommentsModal
        visible={showComments}
        onClose={() => setShowComments(false)}
        postId={activePostId}
      />

      <FavoritesModal
        visible={showFavorites}
        onClose={() => setShowFavorites(false)}
        tracks={audio.tracks}
        currentTrackIndex={audio.currentTrackIndex}
        onPlayTrack={audio.playTrack}
      />

      <SocialLinksModal
        visible={showSocialLinks}
        onClose={() => setShowSocialLinks(false)}
      />

      <LyricsModal
        visible={showLyrics}
        onClose={() => setShowLyrics(false)}
        trackId={audio.currentTrackIndex + 1}
        position={audio.position}
        duration={audio.duration}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  feedContainer: {
    flex: 1,
  },
});
