import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import { colors, spacing, borderRadius } from '../theme';

interface IconButtonProps {
  onPress: () => void;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'ghost' | 'filled' | 'outline';
  disabled?: boolean;
  style?: ViewStyle;
  testID?: string;
}

export function IconButton({
  onPress,
  children,
  size = 'md',
  variant = 'ghost',
  disabled = false,
  style,
  testID,
}: IconButtonProps) {
  const sizeStyles = {
    sm: styles.sm,
    md: styles.md,
    lg: styles.lg,
  };

  const variantStyles = {
    ghost: styles.ghost,
    filled: styles.filled,
    outline: styles.outline,
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      testID={testID}
      style={({ pressed }) => [
        styles.base,
        sizeStyles[size],
        variantStyles[variant],
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.full,
  },
  sm: {
    width: 32,
    height: 32,
  },
  md: {
    width: 44,
    height: 44,
  },
  lg: {
    width: 56,
    height: 56,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  filled: {
    backgroundColor: colors.surfaceLight,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.5,
  },
});
