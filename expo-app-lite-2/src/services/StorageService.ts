import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  FAVORITES: 'ego_favorites',
  PLAYLISTS: 'ego_playlists',
  COMMENTS: 'ego_comments',
  INTERACTIONS: 'ego_interactions',
};

export interface Playlist {
  id: string;
  name: string;
  trackIds: string[];
  createdAt: string;
}

export interface Comment {
  id: string;
  text: string;
  timestamp: string;
  reactions: Record<string, number>;
}

export interface Interactions {
  likes: number;
  streams: number;
  shares: number;
  hasLiked: boolean;
}

class StorageService {
  async getFavorites(): Promise<string[]> {
    try {
      const data = await AsyncStorage.getItem(KEYS.FAVORITES);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  async setFavorites(favorites: string[]): Promise<void> {
    await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(favorites));
  }

  async toggleFavorite(trackId: string): Promise<boolean> {
    const favorites = await this.getFavorites();
    const index = favorites.indexOf(trackId);
    
    if (index === -1) {
      favorites.push(trackId);
    } else {
      favorites.splice(index, 1);
    }
    
    await this.setFavorites(favorites);
    return index === -1;
  }

  async getPlaylists(): Promise<Playlist[]> {
    try {
      const data = await AsyncStorage.getItem(KEYS.PLAYLISTS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  async savePlaylists(playlists: Playlist[]): Promise<void> {
    await AsyncStorage.setItem(KEYS.PLAYLISTS, JSON.stringify(playlists));
  }

  async createPlaylist(name: string): Promise<Playlist> {
    const playlists = await this.getPlaylists();
    const newPlaylist: Playlist = {
      id: Date.now().toString(),
      name,
      trackIds: [],
      createdAt: new Date().toISOString(),
    };
    playlists.push(newPlaylist);
    await this.savePlaylists(playlists);
    return newPlaylist;
  }

  async deletePlaylist(playlistId: string): Promise<void> {
    const playlists = await this.getPlaylists();
    const filtered = playlists.filter(p => p.id !== playlistId);
    await this.savePlaylists(filtered);
  }

  async addTrackToPlaylist(playlistId: string, trackId: string): Promise<void> {
    const playlists = await this.getPlaylists();
    const playlist = playlists.find(p => p.id === playlistId);
    
    if (playlist && !playlist.trackIds.includes(trackId)) {
      playlist.trackIds.push(trackId);
      await this.savePlaylists(playlists);
    }
  }

  async removeTrackFromPlaylist(playlistId: string, trackId: string): Promise<void> {
    const playlists = await this.getPlaylists();
    const playlist = playlists.find(p => p.id === playlistId);
    
    if (playlist) {
      playlist.trackIds = playlist.trackIds.filter(id => id !== trackId);
      await this.savePlaylists(playlists);
    }
  }

  async getComments(postId: string): Promise<Comment[]> {
    try {
      const data = await AsyncStorage.getItem(KEYS.COMMENTS);
      const allComments = data ? JSON.parse(data) : {};
      return allComments[postId] || [];
    } catch {
      return [];
    }
  }

  async addComment(postId: string, text: string): Promise<Comment> {
    const data = await AsyncStorage.getItem(KEYS.COMMENTS);
    const allComments = data ? JSON.parse(data) : {};
    
    const newComment: Comment = {
      id: Date.now().toString(),
      text,
      timestamp: new Date().toISOString(),
      reactions: {},
    };
    
    if (!allComments[postId]) {
      allComments[postId] = [];
    }
    allComments[postId].push(newComment);
    
    await AsyncStorage.setItem(KEYS.COMMENTS, JSON.stringify(allComments));
    return newComment;
  }

  async addReaction(postId: string, commentId: string, emoji: string): Promise<void> {
    const data = await AsyncStorage.getItem(KEYS.COMMENTS);
    const allComments = data ? JSON.parse(data) : {};
    
    const comments = allComments[postId] || [];
    const comment = comments.find((c: Comment) => c.id === commentId);
    
    if (comment) {
      comment.reactions[emoji] = (comment.reactions[emoji] || 0) + 1;
      await AsyncStorage.setItem(KEYS.COMMENTS, JSON.stringify(allComments));
    }
  }

  async getInteractions(postId: string): Promise<Interactions> {
    try {
      const data = await AsyncStorage.getItem(KEYS.INTERACTIONS);
      const allInteractions = data ? JSON.parse(data) : {};
      return allInteractions[postId] || { likes: 0, streams: 0, shares: 0, hasLiked: false };
    } catch {
      return { likes: 0, streams: 0, shares: 0, hasLiked: false };
    }
  }

  async updateInteraction(postId: string, type: 'likes' | 'streams' | 'shares'): Promise<Interactions> {
    const data = await AsyncStorage.getItem(KEYS.INTERACTIONS);
    const allInteractions = data ? JSON.parse(data) : {};
    
    if (!allInteractions[postId]) {
      allInteractions[postId] = { likes: 0, streams: 0, shares: 0, hasLiked: false };
    }
    
    if (type === 'likes' && allInteractions[postId].hasLiked) {
      return allInteractions[postId];
    }
    
    allInteractions[postId][type]++;
    
    if (type === 'likes') {
      allInteractions[postId].hasLiked = true;
    }
    
    await AsyncStorage.setItem(KEYS.INTERACTIONS, JSON.stringify(allInteractions));
    return allInteractions[postId];
  }
}

export const storageService = new StorageService();
