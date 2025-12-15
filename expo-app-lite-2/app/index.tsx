import { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Dimensions, Pressable, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Video, ResizeMode, AVPlaybackStatus } from 'expo-av';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming,
  runOnJS 
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../src/theme';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const videoRef = useRef<Video>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [showUnmuteHint, setShowUnmuteHint] = useState(false);
  const progress = useSharedValue(0);
  const opacity = useSharedValue(1);

  useEffect(() => {
    progress.value = withTiming(1, { duration: 8000 });

    const timer = setTimeout(() => {
      opacity.value = withTiming(0, { duration: 500 }, () => {
        runOnJS(navigateToHome)();
      });
    }, 8000);

    tryUnmutedAutoplay();

    return () => clearTimeout(timer);
  }, []);

  const navigateToHome = () => {
    router.replace('/home');
  };

  const tryUnmutedAutoplay = async () => {
    try {
      await videoRef.current?.playAsync();
      await videoRef.current?.setIsMutedAsync(false);
      setIsMuted(false);
    } catch {
      setShowUnmuteHint(true);
    }
  };

  const toggleMute = async () => {
    const newMuted = !isMuted;
    await videoRef.current?.setIsMutedAsync(newMuted);
    setIsMuted(newMuted);
    setShowUnmuteHint(false);
  };

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.container, containerStyle]} testID="splash-screen">
      <Video
        ref={videoRef}
        source={require('../assets/ego_splash_new.mp4')}
        style={styles.video}
        resizeMode={ResizeMode.COVER}
        shouldPlay
        isMuted={isMuted}
        isLooping={false}
      />

      {showUnmuteHint && (
        <Pressable style={styles.unmuteButton} onPress={toggleMute} testID="button-unmute">
          <Ionicons name="volume-high" size={20} color={colors.background} />
          <Text style={styles.unmuteText}>Tap to unmute</Text>
        </Pressable>
      )}

      {!showUnmuteHint && (
        <Pressable style={styles.muteToggle} onPress={toggleMute} testID="button-toggle-mute">
          <Ionicons 
            name={isMuted ? 'volume-mute' : 'volume-high'} 
            size={20} 
            color={colors.text} 
          />
        </Pressable>
      )}

      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressBar, progressStyle]} />
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  video: {
    width,
    height,
    position: 'absolute',
  },
  unmuteButton: {
    position: 'absolute',
    bottom: 96,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
  },
  unmuteText: {
    color: colors.background,
    fontWeight: '600',
  },
  muteToggle: {
    position: 'absolute',
    bottom: 96,
    right: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressContainer: {
    position: 'absolute',
    bottom: 32,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  progressTrack: {
    width: 128,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: colors.primary,
  },
});
