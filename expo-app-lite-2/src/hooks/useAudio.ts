import { useState, useEffect, useCallback } from 'react';
import { AVPlaybackStatus } from 'expo-av';
import { audioService, tracks, Track } from '../services/AudioService';

export interface AudioState {
  isPlaying: boolean;
  currentTrack: Track | null;
  currentTrackIndex: number;
  position: number;
  duration: number;
  isShuffleOn: boolean;
  repeatMode: 'off' | 'all' | 'one';
  volume: number;
}

export function useAudio() {
  const [state, setState] = useState<AudioState>({
    isPlaying: false,
    currentTrack: tracks[0],
    currentTrackIndex: 0,
    position: 0,
    duration: 0,
    isShuffleOn: false,
    repeatMode: 'off',
    volume: 1,
  });

  useEffect(() => {
    const unsubscribe = audioService.addListener((status: AVPlaybackStatus) => {
      if (status.isLoaded) {
        setState(prev => ({
          ...prev,
          isPlaying: status.isPlaying,
          position: status.positionMillis,
          duration: status.durationMillis || 0,
          currentTrackIndex: audioService.getCurrentTrackIndex(),
          currentTrack: audioService.getCurrentTrack(),
        }));
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const play = useCallback(async () => {
    await audioService.play();
  }, []);

  const pause = useCallback(async () => {
    await audioService.pause();
  }, []);

  const togglePlayPause = useCallback(async () => {
    await audioService.togglePlayPause();
  }, []);

  const seek = useCallback(async (position: number) => {
    await audioService.seek(position);
  }, []);

  const setVolume = useCallback(async (volume: number) => {
    await audioService.setVolume(volume);
    setState(prev => ({ ...prev, volume }));
  }, []);

  const skipNext = useCallback(async () => {
    await audioService.skipNext();
  }, []);

  const skipPrevious = useCallback(async () => {
    await audioService.skipPrevious();
  }, []);

  const playTrack = useCallback(async (index: number) => {
    await audioService.playTrack(index);
  }, []);

  const toggleShuffle = useCallback(() => {
    const isShuffleOn = audioService.toggleShuffle();
    setState(prev => ({ ...prev, isShuffleOn }));
  }, []);

  const toggleRepeat = useCallback(() => {
    const repeatMode = audioService.toggleRepeat();
    setState(prev => ({ ...prev, repeatMode }));
  }, []);

  return {
    ...state,
    tracks,
    play,
    pause,
    togglePlayPause,
    seek,
    setVolume,
    skipNext,
    skipPrevious,
    playTrack,
    toggleShuffle,
    toggleRepeat,
  };
}
