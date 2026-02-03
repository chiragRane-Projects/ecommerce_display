import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from './redux';
import { toggleFavorite } from '../store/slices/favoritesSlice';

export const useFavorites = () => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(state => state.favorites.items);

  const handleToggleFavorite = useCallback((productId: number) => {
    dispatch(toggleFavorite(productId));
  }, [dispatch]);

  const isFavorite = useCallback((productId: number) => {
    return favorites.includes(productId);
  }, [favorites]);

  return {
    favorites,
    handleToggleFavorite,
    isFavorite,
  };
};