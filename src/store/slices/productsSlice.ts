import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Product, ProductsState } from '../../types/product';
import { fetchProducts } from '../../api/productsApi';

export const loadProducts = createAsyncThunk(
  'products/loadProducts',
  async ({ page, reset }: { page: number; reset?: boolean }) => {
    const limit = 10;
    const offset = reset ? 0 : page * limit;
    const products = await fetchProducts(limit, offset);
    return { products, reset };
  }
);

const initialState: ProductsState = {
  items: [],
  loading: false,
  error: null,
  searchQuery: '',
  page: 0,
  hasMore: true,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadProducts.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.reset) {
          state.items = action.payload.products;
          state.page = 0;
        } else {
          state.items.push(...action.payload.products);
        }
        state.hasMore = action.payload.products.length === 10;
        if (!action.payload.reset) {
          state.page += 1;
        }
      })
      .addCase(loadProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load products';
      });
  },
});

export const { setSearchQuery, clearError } = productsSlice.actions;
export default productsSlice.reducer;