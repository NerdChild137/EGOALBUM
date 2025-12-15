import { View, Image, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../theme';

interface HeaderProps {
  onSocialClick: () => void;
  onFavoritesClick: () => void;
}

export function Header({ onSocialClick, onFavoritesClick }: HeaderProps) {
  return (
    <View style={styles.container} testID="header-app">
      <Pressable 
        style={styles.iconButton} 
        onPress={onSocialClick}
        testID="button-social-links"
      >
        <Ionicons name="people" size={24} color={colors.text} />
      </Pressable>

      <Image
        source={require('../../assets/Adobe Express - file_1761185124996.png')}
        style={styles.logo}
        resizeMode="contain"
        testID="img-header-logo"
      />

      <Pressable 
        style={styles.iconButton} 
        onPress={onFavoritesClick}
        testID="button-favorites"
      >
        <Ionicons name="heart" size={24} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[4],
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  iconButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 40,
    height: 40,
  },
});
