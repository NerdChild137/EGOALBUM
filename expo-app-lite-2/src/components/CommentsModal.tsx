import { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Pressable, 
  FlatList, 
  TextInput,
  KeyboardAvoidingView,
  Platform 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Modal } from './Modal';
import { colors, spacing, fontSizes, borderRadius } from '../theme';
import { useComments } from '../hooks/useStorage';
import { Comment } from '../services/StorageService';

const REACTIONS = ['fire', 'heart', 'sad', 'thumbs-up'];
const REACTION_EMOJIS: Record<string, string> = {
  'fire': 'flame',
  'heart': 'heart',
  'sad': 'sad',
  'thumbs-up': 'thumbs-up',
};

interface CommentsModalProps {
  visible: boolean;
  onClose: () => void;
  postId: string;
}

export function CommentsModal({ visible, onClose, postId }: CommentsModalProps) {
  const { comments, addComment, addReaction } = useComments(postId);
  const [newComment, setNewComment] = useState('');

  const handleSubmit = async () => {
    if (!newComment.trim()) return;
    await addComment(newComment.trim());
    setNewComment('');
  };

  const formatTime = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
    return `${Math.floor(minutes / 1440)}d ago`;
  };

  const renderComment = ({ item }: { item: Comment }) => (
    <View style={styles.commentItem} testID={`comment-${item.id}`}>
      <View style={styles.commentHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>U</Text>
        </View>
        <View style={styles.commentContent}>
          <Text style={styles.commentUsername}>User</Text>
          <Text style={styles.commentText}>{item.text}</Text>
          <Text style={styles.commentTime}>{formatTime(item.timestamp)}</Text>
        </View>
      </View>
      
      <View style={styles.reactionRow}>
        {REACTIONS.map((reaction) => (
          <Pressable
            key={reaction}
            style={styles.reactionButton}
            onPress={() => addReaction(item.id, reaction)}
            testID={`button-reaction-${reaction}-${item.id}`}
          >
            <Ionicons 
              name={REACTION_EMOJIS[reaction] as any} 
              size={16} 
              color={colors.textSecondary} 
            />
            {item.reactions[reaction] && (
              <Text style={styles.reactionCount}>{item.reactions[reaction]}</Text>
            )}
          </Pressable>
        ))}
      </View>
    </View>
  );

  return (
    <Modal visible={visible} onClose={onClose} testID="comments-modal">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Comments</Text>
          <Pressable onPress={onClose} style={styles.closeButton} testID="button-close-comments">
            <Ionicons name="close" size={24} color={colors.text} />
          </Pressable>
        </View>

        <FlatList
          data={comments}
          renderItem={renderComment}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="chatbubble-outline" size={48} color={colors.textMuted} />
              <Text style={styles.emptyText}>No comments yet</Text>
              <Text style={styles.emptySubtext}>Be the first to comment</Text>
            </View>
          }
        />

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Add a comment..."
            placeholderTextColor={colors.textMuted}
            value={newComment}
            onChangeText={setNewComment}
            onSubmitEditing={handleSubmit}
            testID="input-comment"
          />
          <Pressable 
            onPress={handleSubmit} 
            style={styles.sendButton}
            testID="button-send-comment"
          >
            <Ionicons name="send" size={20} color={colors.primary} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    maxHeight: '70%',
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
    flexGrow: 1,
  },
  commentItem: {
    marginBottom: spacing[4],
  },
  commentHeader: {
    flexDirection: 'row',
    gap: spacing[3],
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.text,
    fontWeight: '600',
  },
  commentContent: {
    flex: 1,
  },
  commentUsername: {
    color: colors.text,
    fontWeight: '600',
    fontSize: fontSizes.sm,
  },
  commentText: {
    color: colors.text,
    fontSize: fontSizes.base,
    marginTop: spacing[1],
    lineHeight: fontSizes.base * 1.4,
  },
  commentTime: {
    color: colors.textMuted,
    fontSize: fontSizes.xs,
    marginTop: spacing[1],
  },
  reactionRow: {
    flexDirection: 'row',
    gap: spacing[2],
    marginTop: spacing[2],
    marginLeft: 48,
  },
  reactionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[1],
    paddingVertical: spacing[1],
    paddingHorizontal: spacing[2],
    backgroundColor: colors.surfaceLight,
    borderRadius: borderRadius.full,
  },
  reactionCount: {
    color: colors.textSecondary,
    fontSize: fontSizes.xs,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing[8],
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
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing[4],
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing[3],
  },
  input: {
    flex: 1,
    height: 44,
    backgroundColor: colors.surfaceLight,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing[4],
    color: colors.text,
    fontSize: fontSizes.base,
  },
  sendButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
