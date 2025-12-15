import { View, Text, Image, StyleSheet, Dimensions, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSizes, borderRadius } from '../theme';
import { useInteractions } from '../hooks/useStorage';

const { width, height } = Dimensions.get('window');
const CARD_HEIGHT = height - 56 - 80;

interface Post {
  id: string;
  username: string;
  caption: string;
  trackId: string;
}

interface VideoCardProps {
  post: Post;
  isActive: boolean;
  onComment: () => void;
}

export function VideoCard({ post, isActive, onComment }: VideoCardProps) {
  const { interactions, like, share } = useInteractions(post.id);

  const formatCount = (count: number): string => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  return (
    <View style={styles.container} testID={`video-card-${post.id}`}>
      <Image
        source={require('../../assets/EGO CAUTION_1761713471769.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      <View style={styles.overlay} />

      <View style={styles.metadata}>
        <Text style={styles.username} testID={`text-username-${post.id}`}>
          {post.username}
        </Text>
        <Text style={styles.caption} testID={`text-caption-${post.id}`}>
          {post.caption}
        </Text>
      </View>

      <View style={styles.interactions}>
        <Pressable 
          style={styles.interactionButton} 
          onPress={like}
          testID={`button-like-${post.id}`}
        >
          <Ionicons 
            name={interactions.hasLiked ? 'heart' : 'heart-outline'} 
            size={28} 
            color={interactions.hasLiked ? colors.heart : colors.text} 
          />
          <Text style={styles.interactionCount}>{formatCount(interactions.likes)}</Text>
        </Pressable>

        <Pressable 
          style={styles.interactionButton}
          testID={`button-streams-${post.id}`}
        >
          <Ionicons name="play" size={28} color={colors.text} />
          <Text style={styles.interactionCount}>{formatCount(interactions.streams)}</Text>
        </Pressable>

        <Pressable 
          style={styles.interactionButton} 
          onPress={onComment}
          testID={`button-comment-${post.id}`}
        >
          <Ionicons name="chatbubble-outline" size={26} color={colors.text} />
          <Text style={styles.interactionCount}>0</Text>
        </Pressable>

        <Pressable 
          style={styles.interactionButton} 
          onPress={share}
          testID={`button-share-${post.id}`}
        >
          <Ionicons name="share-social-outline" size={26} color={colors.text} />
          <Text style={styles.interactionCount}>{formatCount(interactions.shares)}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width,
    height: CARD_HEIGHT,
    backgroundColor: colors.background,
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  metadata: {
    position: 'absolute',
    bottom: 100,
    left: spacing[4],
    right: 80,
  },
  username: {
    color: colors.text,
    fontSize: fontSizes.lg,
    fontWeight: '700',
    marginBottom: spacing[1],
  },
  caption: {
    color: colors.text,
    fontSize: fontSizes.base,
    lineHeight: fontSizes.base * 1.4,
  },
  interactions: {
    position: 'absolute',
    right: spacing[4],
    bottom: 100,
    alignItems: 'center',
    gap: spacing[4],
  },
  interactionButton: {
    alignItems: 'center',
  },
  interactionCount: {
    color: colors.text,
    fontSize: fontSizes.xs,
    marginTop: spacing[1],
  },
});
