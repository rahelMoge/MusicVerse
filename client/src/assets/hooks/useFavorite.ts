import { useState, useCallback } from 'react';
import { favoritesService } from '../../services/api';
import toast from 'react-hot-toast';
import { useAuth } from './useAuth';

export const useFavorite = (initialFavorites: string[] = []) => {
  const { isAuthenticated } = useAuth();
  const [favorites, setFavorites] = useState<string[]>(initialFavorites);
  const [isLoading, setIsLoading] = useState(false);

  const isFavorite = useCallback(
    (musicId: string) => favorites.includes(musicId),
    [favorites]
  );

  const toggleFavorite = useCallback(
    async (musicId: string) => {
      if (!isAuthenticated) {
        toast.error('Please login to add favorites');
        return;
      }

      setIsLoading(true);
      try {
        if (isFavorite(musicId)) {
          await favoritesService.remove(musicId);
          setFavorites((prev) => prev.filter((id) => id !== musicId));
          toast.success('Removed from favorites');
        } else {
          await favoritesService.add(musicId);
          setFavorites((prev) => [...prev, musicId]);
          toast.success('Added to favorites');
        }
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Failed to update favorites');
      } finally {
        setIsLoading(false);
      }
    },
    [isAuthenticated, isFavorite]
  );

  const fetchFavorites = useCallback(async () => {
    if (!isAuthenticated) return;

    setIsLoading(true);
    try {
      const response = await favoritesService.getAll();
      const favoriteIds = response.data.data.map((fav: any) => fav.music._id || fav.music);
      setFavorites(favoriteIds);
    } catch (error) {
      console.error('Failed to fetch favorites:', error);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  return {
    favorites,
    isFavorite,
    toggleFavorite,
    fetchFavorites,
    isLoading,
  };
};
