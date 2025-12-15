import { Audio, AVPlaybackStatus } from 'expo-av';

export interface Track {
  id: string;
  title: string;
  artist: string;
  audioFile: any;
}

export const tracks: Track[] = [
  { id: '1', title: 'WHO ELSE', artist: 'Tyrian Purple', audioFile: require('../../assets/audio/WHO_ELSE.mp3') },
  { id: '2', title: 'BABAR', artist: 'Tyrian Purple', audioFile: require('../../assets/audio/BABAR.mp3') },
  { id: '3', title: 'COME OUTSIDE', artist: 'Tyrian Purple', audioFile: require('../../assets/audio/COME_OUTSIDE.mp3') },
  { id: '4', title: 'GOOD LIFE', artist: 'Tyrian Purple', audioFile: require('../../assets/audio/GOOD_LIFE.mp3') },
  { id: '5', title: 'MONSTER', artist: 'Tyrian Purple', audioFile: require('../../assets/audio/MONSTER.mp3') },
  { id: '6', title: 'BOMBOCLAT', artist: 'Tyrian Purple', audioFile: require('../../assets/audio/BOMBOCLAT.mp3') },
  { id: '7', title: 'GODZ', artist: 'Tyrian Purple', audioFile: require('../../assets/audio/GODZ.mp3') },
  { id: '8', title: 'HEAVENS GATE', artist: 'Tyrian Purple', audioFile: require('../../assets/audio/HEAVENS_GATE.mp3') },
  { id: '9', title: 'LYLAT', artist: 'Tyrian Purple', audioFile: require('../../assets/audio/LYLAT.mp3') },
  { id: '10', title: 'FOLLOW', artist: 'Tyrian Purple', audioFile: require('../../assets/audio/FOLLOW.mp3') },
  { id: '11', title: 'MASSAI JUMP', artist: 'Tyrian Purple', audioFile: require('../../assets/audio/MASSAI_JUMP.mp3') },
  { id: '12', title: "I AIN'T WORRIED", artist: 'Tyrian Purple', audioFile: require('../../assets/audio/I_AINT_WORRIED.mp3') },
  { id: '13', title: 'MAKE IT OUT', artist: 'Tyrian Purple', audioFile: require('../../assets/audio/MAKE_IT_OUT.mp3') },
];

type PlaybackStatusListener = (status: AVPlaybackStatus) => void;

class AudioService {
  private sound: Audio.Sound | null = null;
  private currentTrackIndex: number = 0;
  private isPlaying: boolean = false;
  private isShuffleOn: boolean = false;
  private repeatMode: 'off' | 'all' | 'one' = 'off';
  private shuffleOrder: number[] = [];
  private listeners: Set<PlaybackStatusListener> = new Set();

  constructor() {
    this.initAudio();
  }

  private async initAudio() {
    await Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: true,
      shouldDuckAndroid: true,
    });
  }

  addListener(listener: PlaybackStatusListener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notifyListeners(status: AVPlaybackStatus) {
    this.listeners.forEach(listener => listener(status));
  }

  async loadTrack(index: number) {
    if (this.sound) {
      await this.sound.unloadAsync();
    }

    this.currentTrackIndex = index;
    const track = tracks[index];

    const { sound } = await Audio.Sound.createAsync(
      track.audioFile,
      { shouldPlay: false },
      this.onPlaybackStatusUpdate.bind(this)
    );

    this.sound = sound;
    return sound;
  }

  private onPlaybackStatusUpdate(status: AVPlaybackStatus) {
    this.notifyListeners(status);

    if (status.isLoaded && status.didJustFinish) {
      this.handleTrackEnd();
    }
  }

  private async handleTrackEnd() {
    if (this.repeatMode === 'one') {
      await this.sound?.replayAsync();
    } else {
      await this.skipNext();
    }
  }

  async play() {
    if (!this.sound) {
      await this.loadTrack(this.currentTrackIndex);
    }
    await this.sound?.playAsync();
    this.isPlaying = true;
  }

  async pause() {
    await this.sound?.pauseAsync();
    this.isPlaying = false;
  }

  async togglePlayPause() {
    if (this.isPlaying) {
      await this.pause();
    } else {
      await this.play();
    }
  }

  async seek(positionMillis: number) {
    await this.sound?.setPositionAsync(positionMillis);
  }

  async setVolume(volume: number) {
    await this.sound?.setVolumeAsync(volume);
  }

  async skipNext() {
    let nextIndex: number;

    if (this.isShuffleOn) {
      const currentShuffleIndex = this.shuffleOrder.indexOf(this.currentTrackIndex);
      const nextShuffleIndex = (currentShuffleIndex + 1) % this.shuffleOrder.length;
      nextIndex = this.shuffleOrder[nextShuffleIndex];
    } else {
      nextIndex = (this.currentTrackIndex + 1) % tracks.length;
    }

    await this.loadTrack(nextIndex);
    if (this.isPlaying) {
      await this.play();
    }
  }

  async skipPrevious() {
    let prevIndex: number;

    if (this.isShuffleOn) {
      const currentShuffleIndex = this.shuffleOrder.indexOf(this.currentTrackIndex);
      const prevShuffleIndex = (currentShuffleIndex - 1 + this.shuffleOrder.length) % this.shuffleOrder.length;
      prevIndex = this.shuffleOrder[prevShuffleIndex];
    } else {
      prevIndex = (this.currentTrackIndex - 1 + tracks.length) % tracks.length;
    }

    await this.loadTrack(prevIndex);
    if (this.isPlaying) {
      await this.play();
    }
  }

  async playTrack(index: number) {
    await this.loadTrack(index);
    await this.play();
  }

  toggleShuffle() {
    this.isShuffleOn = !this.isShuffleOn;
    if (this.isShuffleOn) {
      this.shuffleOrder = [...Array(tracks.length).keys()].sort(() => Math.random() - 0.5);
    }
    return this.isShuffleOn;
  }

  toggleRepeat(): 'off' | 'all' | 'one' {
    const modes: ('off' | 'all' | 'one')[] = ['off', 'all', 'one'];
    const currentIndex = modes.indexOf(this.repeatMode);
    this.repeatMode = modes[(currentIndex + 1) % modes.length];
    return this.repeatMode;
  }

  getCurrentTrackIndex() {
    return this.currentTrackIndex;
  }

  getCurrentTrack() {
    return tracks[this.currentTrackIndex];
  }

  getIsPlaying() {
    return this.isPlaying;
  }

  getIsShuffleOn() {
    return this.isShuffleOn;
  }

  getRepeatMode() {
    return this.repeatMode;
  }

  async cleanup() {
    if (this.sound) {
      await this.sound.unloadAsync();
      this.sound = null;
    }
  }
}

export const audioService = new AudioService();
