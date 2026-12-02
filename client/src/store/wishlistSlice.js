import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';

const getInitialWishlist = () => {
  if (typeof window === 'undefined') return [];
  try {
    const saved = localStorage.getItem('shopsphere_wishlist');
    return saved ? JSON.parse(saved) : ['prod-s1', 'prod-f1']; // Default with 2 items for demonstration
  } catch (e) {
    return ['prod-s1', 'prod-f1'];
  }
};

const initialSaved = getInitialWishlist();

const initialState = {
  wishlist: initialSaved,
  products: initialSaved,
  loading: false,
  error: null
};

export const fetchWishlist = createAsyncThunk(
  'wishlist/fetchWishlist',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/wishlist');
      if (response.data?.wishlist?.products) {
        return response.data.wishlist.products;
      }
      return getInitialWishlist();
    } catch (error) {
      return getInitialWishlist();
    }
  }
);

export const toggleWishlist = createAsyncThunk(
  'wishlist/toggleWishlist',
  async (productId, { rejectWithValue }) => {
    try {
      const response = await api.post('/wishlist/toggle', { productId });
      return response.data.wishlist.products;
    } catch (error) {
      return productId; // Return productId to toggle locally
    }
  }
);

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    clearWishlist: (state) => {
      state.wishlist = [];
      state.products = [];
      localStorage.removeItem('shopsphere_wishlist');
    },
    localToggleWishlist: (state, action) => {
      const id = action.payload;
      const idx = state.wishlist.findIndex((item) => (typeof item === 'string' ? item : (item._id || item.id)) === id);
      if (idx > -1) {
        state.wishlist.splice(idx, 1);
      } else {
        state.wishlist.push(id);
      }
      state.products = state.wishlist;
      try {
        localStorage.setItem('shopsphere_wishlist', JSON.stringify(state.wishlist));
      } catch (e) {}
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.loading = false;
        if (Array.isArray(action.payload)) {
          state.wishlist = action.payload;
          state.products = action.payload;
          try {
            localStorage.setItem('shopsphere_wishlist', JSON.stringify(state.wishlist));
          } catch (e) {}
        }
      })
      .addCase(toggleWishlist.fulfilled, (state, action) => {
        if (Array.isArray(action.payload)) {
          state.wishlist = action.payload;
          state.products = action.payload;
        } else if (typeof action.payload === 'string') {
          const id = action.payload;
          const idx = state.wishlist.findIndex((item) => (typeof item === 'string' ? item : (item._id || item.id)) === id);
          if (idx > -1) {
            state.wishlist.splice(idx, 1);
          } else {
            state.wishlist.push(id);
          }
          state.products = state.wishlist;
        }
        try {
          localStorage.setItem('shopsphere_wishlist', JSON.stringify(state.wishlist));
        } catch (e) {}
      })
      .addCase(toggleWishlist.rejected, (state, action) => {
        // Toggle locally
        const id = action.meta.arg;
        if (id) {
          const idx = state.wishlist.findIndex((item) => (typeof item === 'string' ? item : (item._id || item.id)) === id);
          if (idx > -1) {
            state.wishlist.splice(idx, 1);
          } else {
            state.wishlist.push(id);
          }
          state.products = state.wishlist;
          try {
            localStorage.setItem('shopsphere_wishlist', JSON.stringify(state.wishlist));
          } catch (e) {}
        }
      });
  }
});

export const { clearWishlist, localToggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
