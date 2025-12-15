import { View, Text, StyleSheet, Pressable, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Modal } from './Modal';
import { colors, spacing, fontSizes, borderRadius } from '../theme';

interface SocialLink {
  id: string;
  name: string;
  icon: string;
  url: string;
  color: string;
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    icon: 'logo-instagram',
    url: 'https://instagram.com/tyrianpurple',
    color: '#E4405F',
  },
  {
    id: 'twitter',
    name: 'X (Twitter)',
    icon: 'logo-twitter',
    url: 'https://twitter.com/tyrianpurple',
    color: '#1DA1F2',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: 'logo-tiktok',
    url: 'https://tiktok.com/@tyrianpurple',
    color: '#000000',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: 'logo-youtube',
    url: 'https://youtube.com/@tyrianpurple',
    color: '#FF0000',
  },
];

interface SocialLinksModalProps {
  visible: boolean;
  onClose: () => void;
}

export function SocialLinksModal({ visible, onClose }: SocialLinksModalProps) {
  const handlePress = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <Modal visible={visible} onClose={onClose} testID="social-links-modal">
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Follow Tyrian Purple</Text>
          <Pressable onPress={onClose} style={styles.closeButton} testID="button-close-social">
            <Ionicons name="close" size={24} color={colors.text} />
          </Pressable>
        </View>

        <View style={styles.content}>
          <Text style={styles.subtitle}>Connect on social media for the latest updates</Text>

          {SOCIAL_LINKS.map((link) => (
            <Pressable
              key={link.id}
              style={styles.linkItem}
              onPress={() => handlePress(link.url)}
              testID={`link-${link.id}`}
            >
              <View style={[styles.iconContainer, { backgroundColor: link.color }]}>
                <Ionicons name={link.icon as any} size={24} color={colors.text} />
              </View>
              <Text style={styles.linkName}>{link.name}</Text>
              <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </Pressable>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>EGO PRE-MIX</Text>
          <Text style={styles.footerSubtext}>by Tyrian Purple</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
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
  content: {
    padding: spacing[4],
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: fontSizes.sm,
    marginBottom: spacing[4],
    textAlign: 'center',
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing[3],
    backgroundColor: colors.surfaceLight,
    borderRadius: borderRadius.lg,
    marginBottom: spacing[3],
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkName: {
    flex: 1,
    color: colors.text,
    fontSize: fontSizes.base,
    fontWeight: '500',
    marginLeft: spacing[3],
  },
  footer: {
    alignItems: 'center',
    padding: spacing[4],
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footerText: {
    color: colors.primary,
    fontSize: fontSizes.lg,
    fontWeight: '700',
  },
  footerSubtext: {
    color: colors.textSecondary,
    fontSize: fontSizes.sm,
    marginTop: spacing[1],
  },
});
