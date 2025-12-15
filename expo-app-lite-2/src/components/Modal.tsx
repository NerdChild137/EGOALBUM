import { Modal as RNModal, View, Pressable, StyleSheet, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  runOnJS 
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { colors, borderRadius, spacing } from '../theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  position?: 'bottom' | 'center' | 'right';
  testID?: string;
}

export function Modal({
  visible,
  onClose,
  children,
  position = 'bottom',
  testID,
}: ModalProps) {
  const translateY = useSharedValue(SCREEN_HEIGHT);
  const translateX = useSharedValue(400);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      opacity.value = withSpring(1);
      if (position === 'bottom') {
        translateY.value = withSpring(0, { damping: 25, stiffness: 300 });
      } else if (position === 'right') {
        translateX.value = withSpring(0, { damping: 25, stiffness: 300 });
      }
    } else {
      opacity.value = withSpring(0);
      if (position === 'bottom') {
        translateY.value = withSpring(SCREEN_HEIGHT);
      } else if (position === 'right') {
        translateX.value = withSpring(400);
      }
    }
  }, [visible, position]);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: opacity.value * 0.8,
  }));

  const contentStyle = useAnimatedStyle(() => {
    if (position === 'bottom') {
      return { transform: [{ translateY: translateY.value }] };
    } else if (position === 'right') {
      return { transform: [{ translateX: translateX.value }] };
    }
    return {};
  });

  const positionStyles = {
    bottom: styles.bottomSheet,
    center: styles.centerModal,
    right: styles.rightSheet,
  };

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
      testID={testID}
    >
      <View style={styles.container}>
        <Animated.View style={[styles.backdrop, backdropStyle]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        </Animated.View>
        
        <Animated.View style={[positionStyles[position], contentStyle]}>
          {children}
        </Animated.View>
      </View>
    </RNModal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.background,
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    maxHeight: SCREEN_HEIGHT * 0.9,
  },
  centerModal: {
    position: 'absolute',
    top: '50%',
    left: spacing[4],
    right: spacing[4],
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    transform: [{ translateY: -100 }],
  },
  rightSheet: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: '85%',
    backgroundColor: colors.surface,
  },
});
