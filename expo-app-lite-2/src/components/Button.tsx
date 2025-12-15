import { Pressable, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme';

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  testID?: string;
}

export function Button({
  onPress,
  title,
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  icon,
  style,
  testID,
}: ButtonProps) {
  const sizeStyles: Record<string, { button: ViewStyle; text: TextStyle }> = {
    sm: { button: styles.buttonSm, text: styles.textSm },
    md: { button: styles.buttonMd, text: styles.textMd },
    lg: { button: styles.buttonLg, text: styles.textLg },
  };

  const variantStyles: Record<string, { button: ViewStyle; text: TextStyle }> = {
    primary: { button: styles.primaryButton, text: styles.primaryText },
    secondary: { button: styles.secondaryButton, text: styles.secondaryText },
    ghost: { button: styles.ghostButton, text: styles.ghostText },
    outline: { button: styles.outlineButton, text: styles.outlineText },
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      testID={testID}
      style={({ pressed }) => [
        styles.base,
        sizeStyles[size].button,
        variantStyles[variant].button,
        fullWidth && styles.fullWidth,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon}
      <Text style={[styles.text, sizeStyles[size].text, variantStyles[variant].text]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.lg,
    gap: spacing[2],
  },
  fullWidth: {
    width: '100%',
  },
  buttonSm: {
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[3],
  },
  buttonMd: {
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[4],
  },
  buttonLg: {
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[6],
  },
  text: {
    ...typography.button,
  },
  textSm: {
    fontSize: 12,
  },
  textMd: {
    fontSize: 14,
  },
  textLg: {
    fontSize: 16,
  },
  primaryButton: {
    backgroundColor: colors.primary,
  },
  primaryText: {
    color: colors.background,
  },
  secondaryButton: {
    backgroundColor: colors.surfaceLight,
  },
  secondaryText: {
    color: colors.text,
  },
  ghostButton: {
    backgroundColor: 'transparent',
  },
  ghostText: {
    color: colors.text,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  },
  outlineText: {
    color: colors.text,
  },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.5,
  },
});
