import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { FavoritesState } from '../../types/product';
import { StorageService } from '../../utils/storage';

export const loadFavorites = createAsyncThunk(
  'favorites/loadFavorites',
  async () => {
    return await StorageService.getFavorites();
  }
);

const initialState: FavoritesState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<number>) => {
      const productId = action.payload;
      const currentIndex = state.items.findIndex(id => id === productId);
      
      if (currentIndex !== -1) {
        state.items.splice(currentIndex, 1);
      } else {
        state.items.push(productId);
      }
      
      // Save immediately after toggle
      StorageService.saveFavorites(state.items).catch(console.warn);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadFavorites.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;