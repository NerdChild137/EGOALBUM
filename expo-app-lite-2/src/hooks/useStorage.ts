import { useState, useEffect, useCallback } from 'react';
import { storageService, Playlist, Comment, Interactions } from '../services/StorageService';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    const data = await storageService.getFavorites();
    setFavorites(new Set(data));
    setLoading(false);
  };

  const toggleFavorite = useCallback(async (trackId: string) => {
    const isFavorite = await storageService.toggleFavorite(trackId);
    setFavorites(prev => {
      const next = new Set(prev);
      if (isFavorite) {
        next.add(trackId);
      } else {
        next.delete(trackId);
      }
      return next;
    });
    return isFavorite;
  }, []);

  const isFavorite = useCallback((trackId: string) => {
    return favorites.has(trackId);
  }, [favorites]);

  return { favorites, loading, toggleFavorite, isFavorite };
}

export function usePlaylists() {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPlaylists();
  }, []);

  const loadPlaylists = async () => {
    const data = await storageService.getPlaylists();
    setPlaylists(data);
    setLoading(false);
  };

  const createPlaylist = useCallback(async (name: string) => {
    const playlist = await storageService.createPlaylist(name);
    setPlaylists(prev => [...prev, playlist]);
    return playlist;
  }, []);

  const deletePlaylist = useCallback(async (playlistId: string) => {
    await storageService.deletePlaylist(playlistId);
    setPlaylists(prev => prev.filter(p => p.id !== playlistId));
  }, []);

  const addTrackToPlaylist = useCallback(async (playlistId: string, trackId: string) => {
    await storageService.addTrackToPlaylist(playlistId, trackId);
    await loadPlaylists();
  }, []);

  const removeTrackFromPlaylist = useCallback(async (playlistId: string, trackId: string) => {
    await storageService.removeTrackFromPlaylist(playlistId, trackId);
    await loadPlaylists();
  }, []);

  return {
    playlists,
    loading,
    createPlaylist,
    deletePlaylist,
    addTrackToPlaylist,
    removeTrackFromPlaylist,
  };
}

export function useComments(postId: string) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadComments();
  }, [postId]);

  const loadComments = async () => {
    const data = await storageService.getComments(postId);
    setComments(data);
    setLoading(false);
  };

  const addComment = useCallback(async (text: string) => {
    const comment = await storageService.addComment(postId, text);
    setComments(prev => [...prev, comment]);
    return comment;
  }, [postId]);

  const addReaction = useCallback(async (commentId: string, emoji: string) => {
    await storageService.addReaction(postId, commentId, emoji);
    await loadComments();
  }, [postId]);

  return { comments, loading, addComment, addReaction };
}

export function useInteractions(postId: string) {
  const [interactions, setInteractions] = useState<Interactions>({
    likes: 0,
    streams: 0,
    shares: 0,
    hasLiked: false,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInteractions();
  }, [postId]);

  const loadInteractions = async () => {
    const data = await storageService.getInteractions(postId);
    setInteractions(data);
    setLoading(false);
  };

  const like = useCallback(async () => {
    const updated = await storageService.updateInteraction(postId, 'likes');
    setInteractions(updated);
  }, [postId]);

  const incrementStreams = useCallback(async () => {
    const updated = await storageService.updateInteraction(postId, 'streams');
    setInteractions(updated);
  }, [postId]);

  const share = useCallback(async () => {
    const updated = await storageService.updateInteraction(postId, 'shares');
    setInteractions(updated);
  }, [postId]);

  return { interactions, loading, like, incrementStreams, share };
}
