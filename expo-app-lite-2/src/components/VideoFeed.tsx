import { useRef, useCallback } from 'react';
import { 
  View, 
  FlatList, 
  StyleSheet, 
  Dimensions,
  ViewToken 
} from 'react-native';
import { VideoCard } from './VideoCard';
import { colors } from '../theme';

const { height } = Dimensions.get('window');
const CARD_HEIGHT = height - 56 - 80;

interface Post {
  id: string;
  username: string;
  caption: string;
  trackId: string;
}

const posts: Post[] = [
  { id: '1', username: 'EGO', caption: 'WHO ELSE can bring this energy? #EGO', trackId: '1' },
  { id: '2', username: 'EGO', caption: 'COME OUTSIDE and feel the vibe', trackId: '3' },
  { id: '3', username: 'EGO', caption: 'BABAR. The eye sees all. Parental Advisory: EGO', trackId: '2' },
  { id: '4', username: 'EGO', caption: 'GOOD LIFE. The visual journey through EGO', trackId: '4' },
  { id: '5', username: 'EGO', caption: 'MONSTER energy. Lost in the chains of sound', trackId: '5' },
  { id: '6', username: 'EGO', caption: 'BOMBOCLAT. The rhythm that cannot be contained', trackId: '6' },
  { id: '7', username: 'EGO', caption: 'GODZ mode activated. This track changed everything', trackId: '7' },
  { id: '8', username: 'EGO', caption: 'HEAVENS GATE opens. Thank you for being part of this journey', trackId: '8' },
];

interface VideoFeedProps {
  currentTrackIndex: number;
  onComment: (postId: string) => void;
}

export function VideoFeed({ currentTrackIndex, onComment }: VideoFeedProps) {
  const flatListRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useCallback(({ viewableItems }: { viewableItems: ViewToken[] }) => {
  }, []);

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50,
  };

  const renderItem = useCallback(({ item, index }: { item: Post; index: number }) => (
    <VideoCard
      post={item}
      isActive={index === currentTrackIndex}
      onComment={() => onComment(item.id)}
    />
  ), [currentTrackIndex, onComment]);

  const keyExtractor = useCallback((item: Post) => item.id, []);

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={posts}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={CARD_HEIGHT}
        snapToAlignment="start"
        decelerationRate="fast"
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(_, index) => ({
          length: CARD_HEIGHT,
          offset: CARD_HEIGHT * index,
          index,
        })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
