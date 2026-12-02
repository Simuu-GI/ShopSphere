import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';
import { products as initialProducts, categories as initialCategories, allBrands } from '../data/products';
import { getCategoryName, getCategorySlug } from '../utils/productUtils';

export const filterAndSortProducts = (items, params = {}) => {
  let result = [...items];

  // Category filter
  if (params.category && params.category !== 'all') {
    const catLower = params.category.toLowerCase();
    result = result.filter((p) => {
      const slug = getCategorySlug(p);
      const name = getCategoryName(p).toLowerCase();
      return slug === catLower || name === catLower;
    });
  }

  // Keyword Search
  if (params.search && params.search.trim()) {
    const q = params.search.toLowerCase().trim();
    result = result.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        (typeof p.brand === 'string' && p.brand.toLowerCase().includes(q)) ||
        getCategoryName(p).toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
    );
  }

  // Brand filter
  if (params.brand && params.brand !== 'all') {
    result = result.filter((p) => p.brand === params.brand);
  }

  // Price range
  if (params.minPrice) {
    result = result.filter((p) => p.price >= Number(params.minPrice));
  }
  if (params.maxPrice) {
    result = result.filter((p) => p.price <= Number(params.maxPrice));
  }

  // Rating filter
  if (params.rating) {
    result = result.filter((p) => p.rating >= Number(params.rating));
  }

  // Availability
  if (params.inStock === true || params.inStock === 'true' || params.availability === 'in-stock') {
    result = result.filter((p) => p.inStock);
  }

  // Discount
  if (params.discount) {
    result = result.filter((p) => p.discount >= Number(params.discount));
  }

  // Featured / New / Trending flags
  if (params.isFeatured) {
    result = result.filter((p) => p.isFeatured);
  }
  if (params.isNew || params.isNewArrival) {
    result = result.filter((p) => p.isNewArrival || p.isNew);
  }
  if (params.isTrending) {
    result = result.filter((p) => p.isTrending);
  }
  if (params.isBestSeller) {
    result = result.filter((p) => p.isBestSeller);
  }

  // Sorting
  if (params.sort) {
    switch (params.sort) {
      case 'price-asc':
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
      case 'rating-desc':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
        break;
      case 'popularity':
      default:
        result.sort((a, b) => (b.numReviews || 0) - (a.numReviews || 0));
        break;
    }
  }

  return result;
};

const initialState = {
  products: initialProducts,
  allProducts: initialProducts,
  brands: allBrands,
  totalProducts: initialProducts.length,
  totalPages: 1,
  currentPage: 1,
  currentProduct: initialProducts[0],
  relatedProducts: initialProducts.slice(1, 5),
  suggestions: [],
  categories: initialCategories,
  loading: false,
  detailLoading: false,
  suggestionsLoading: false,
  categoryLoading: false,
  error: null,
  filters: {
    search: '',
    category: '',
    brand: '',
    minPrice: '',
    maxPrice: '',
    rating: '',
    availability: '',
    discount: '',
    sort: '',
    page: 1,
  }
};

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (filterParams = {}, { rejectWithValue }) => {
    try {
      const cleanParams = {};
      Object.keys(filterParams).forEach((key) => {
        if (filterParams[key] !== '' && filterParams[key] !== null && filterParams[key] !== undefined) {
          cleanParams[key] = filterParams[key];
        }
      });
      const response = await api.get('/products', { params: cleanParams });
      if (response.data && response.data.products && response.data.products.length > 0) {
        return response.data;
      }
      // If server returned empty, fallback to local filtered
      const localFiltered = filterAndSortProducts(initialProducts, filterParams);
      return { products: localFiltered, total: localFiltered.length, pages: 1, currentPage: 1 };
    } catch (error) {
      const localFiltered = filterAndSortProducts(initialProducts, filterParams);
      return { products: localFiltered, total: localFiltered.length, pages: 1, currentPage: 1 };
    }
  }
);

export const fetchProductDetails = createAsyncThunk(
  'products/fetchProductDetails',
  async (productId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/products/${productId}`);
      if (response.data?.product) {
        return response.data;
      }
      const found = initialProducts.find((p) => (p._id || p.id) === productId) || initialProducts[0];
      return {
        product: found,
        related: initialProducts.filter((p) => (p._id || p.id) !== (found._id || found.id) && p.category === found.category).slice(0, 4)
      };
    } catch (error) {
      const found = initialProducts.find((p) => (p._id || p.id) === productId) || initialProducts[0];
      return {
        product: found,
        related: initialProducts.filter((p) => (p._id || p.id) !== (found._id || found.id) && p.category === found.category).slice(0, 4)
      };
    }
  }
);

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/categories');
      if (response.data?.categories?.length) {
        return response.data.categories;
      }
      return initialCategories;
    } catch (error) {
      return initialCategories;
    }
  }
);

export const fetchSearchSuggestions = createAsyncThunk(
  'products/fetchSearchSuggestions',
  async (query, { rejectWithValue }) => {
    try {
      const response = await api.get(`/products/suggestions?q=${query}`);
      if (response.data?.suggestions) return response.data.suggestions;
      return initialProducts.filter(
        (p) =>
          p.name?.toLowerCase().includes(query.toLowerCase()) ||
          getCategoryName(p).toLowerCase().includes(query.toLowerCase()) ||
          (typeof p.brand === 'string' && p.brand.toLowerCase().includes(query.toLowerCase()))
      );
    } catch (error) {
      return initialProducts.filter(
        (p) =>
          p.name?.toLowerCase().includes(query.toLowerCase()) ||
          getCategoryName(p).toLowerCase().includes(query.toLowerCase()) ||
          (typeof p.brand === 'string' && p.brand.toLowerCase().includes(query.toLowerCase()))
      );
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters: (state) => {
      state.filters = { ...initialState.filters };
    },
    clearSuggestions: (state) => {
      state.suggestions = [];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload?.products) {
          state.products = action.payload.products;
          state.totalProducts = action.payload.total || action.payload.products.length;
          state.totalPages = action.payload.pages || 1;
        }
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.loading = false;
      })
      .addCase(fetchProductDetails.pending, (state) => {
        state.detailLoading = true;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.detailLoading = false;
        if (action.payload?.product) {
          state.currentProduct = action.payload.product;
          state.relatedProducts = action.payload.related || [];
        }
      })
      .addCase(fetchProductDetails.rejected, (state) => {
        state.detailLoading = false;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        if (action.payload) {
          state.categories = action.payload;
        }
      })
      .addCase(fetchSearchSuggestions.fulfilled, (state, action) => {
        state.suggestions = action.payload || [];
      });
  }
});

export const { setFilter, resetFilters, clearSuggestions } = productSlice.actions;
export default productSlice.reducer;
