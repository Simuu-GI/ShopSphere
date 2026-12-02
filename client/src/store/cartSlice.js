import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';
import { products as initialProducts } from '../data/products';

const getInitialCart = () => {
  if (typeof window === 'undefined') return [];
  try {
    const saved = localStorage.getItem('shopsphere_cart');
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  // Default sample item for initial display
  const p1 = initialProducts[0];
  return [
    {
      _id: p1._id,
      productId: p1._id,
      product: p1,
      quantity: 1,
      price: p1.price,
      name: p1.name,
      image: p1.images[0]
    }
  ];
};

const initialItems = getInitialCart();

const calculateTotals = (items) => {
  const subtotal = items.reduce((acc, item) => {
    const p = item.product || item;
    const price = p.price || item.price || 0;
    const qty = item.quantity || 1;
    return acc + price * qty;
  }, 0);

  return {
    itemsCount: items.reduce((acc, i) => acc + (i.quantity || 1), 0),
    subtotal,
    tax: Math.round(subtotal * 0.05),
    shipping: subtotal > 999 || subtotal === 0 ? 0 : 99,
    discount: 0,
    total: subtotal + (subtotal > 999 || subtotal === 0 ? 0 : 99) + Math.round(subtotal * 0.05)
  };
};

const initialState = {
  items: initialItems,
  cartItems: initialItems,
  subtotal: calculateTotals(initialItems).subtotal,
  coupon: null,
  loading: false,
  error: null,
  summary: calculateTotals(initialItems)
};

const syncStorage = (items) => {
  try {
    localStorage.setItem('shopsphere_cart', JSON.stringify(items));
  } catch (e) {}
};

export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/cart');
      if (response.data.cart?.items?.length) {
        return response.data.cart.items;
      }
      return getInitialCart();
    } catch (error) {
      return getInitialCart();
    }
  }
);

export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async ({ productId, quantity = 1 }, { rejectWithValue }) => {
    try {
      const response = await api.post('/cart/add', { productId, quantity });
      return response.data.cart?.items;
    } catch (error) {
      return rejectWithValue({ productId, quantity });
    }
  }
);

export const updateCartItem = createAsyncThunk(
  'cart/updateCartItem',
  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      const response = await api.put('/cart/update', { productId, quantity });
      return response.data.cart?.items;
    } catch (error) {
      return rejectWithValue({ productId, quantity });
    }
  }
);

export const removeFromCart = createAsyncThunk(
  'cart/removeFromCart',
  async (productId, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/cart/remove/${productId}`);
      return response.data.cart?.items;
    } catch (error) {
      return rejectWithValue(productId);
    }
  }
);

export const updateCartQuantity = updateCartItem;
export const removeCartItem = removeFromCart;

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearCart: (state) => {
      state.items = [];
      state.cartItems = [];
      state.subtotal = 0;
      state.summary = calculateTotals([]);
      syncStorage([]);
    },
    localAddToCart: (state, action) => {
      const { product, quantity = 1 } = action.payload;
      const pId = product._id || product.id;
      const existing = state.items.find((i) => (i.product?._id || i.product?.id || i._id || i.id || i.productId) === pId);
      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({
          _id: pId,
          productId: pId,
          product,
          quantity,
          price: product.price,
          name: product.name,
          image: product.images?.[0] || product.image
        });
      }
      state.cartItems = state.items;
      state.subtotal = calculateTotals(state.items).subtotal;
      state.summary = calculateTotals(state.items);
      syncStorage(state.items);
    }
  },
  extraReducers: (builder) => {
    const handleCartFulfilled = (state, action) => {
      state.loading = false;
      if (Array.isArray(action.payload)) {
        state.items = action.payload;
        state.cartItems = action.payload;
        state.subtotal = calculateTotals(state.items).subtotal;
        state.summary = calculateTotals(state.items);
        syncStorage(state.items);
      }
    };

    builder
      .addCase(fetchCart.fulfilled, handleCartFulfilled)
      .addCase(addToCart.fulfilled, handleCartFulfilled)
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        const pId = action.payload?.productId || action.meta?.arg?.productId;
        const qty = action.payload?.quantity || action.meta?.arg?.quantity || 1;
        if (pId) {
          const existing = state.items.find((i) => (i.product?._id || i.product?.id || i.id || i._id || i.productId) === pId);
          if (existing) {
            existing.quantity += qty;
          } else {
            const foundProduct = initialProducts.find((p) => (p._id || p.id) === pId) || {
              _id: pId,
              name: 'ShopSphere Piece',
              price: 4500,
              images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80']
            };
            state.items.push({
              _id: pId,
              productId: pId,
              product: foundProduct,
              quantity: qty,
              price: foundProduct.price,
              name: foundProduct.name,
              image: foundProduct.images?.[0] || foundProduct.image
            });
          }
          state.cartItems = state.items;
          state.subtotal = calculateTotals(state.items).subtotal;
          state.summary = calculateTotals(state.items);
          syncStorage(state.items);
        }
      })
      .addCase(updateCartItem.fulfilled, handleCartFulfilled)
      .addCase(updateCartItem.rejected, (state, action) => {
        const pId = action.payload?.productId || action.meta?.arg?.productId;
        const qty = action.payload?.quantity || action.meta?.arg?.quantity;
        if (pId) {
          const item = state.items.find((i) => (i.product?._id || i.product?.id || i.id || i._id || i.productId) === pId);
          if (item) item.quantity = qty;
          state.cartItems = state.items;
          state.subtotal = calculateTotals(state.items).subtotal;
          state.summary = calculateTotals(state.items);
          syncStorage(state.items);
        }
      })
      .addCase(removeFromCart.fulfilled, handleCartFulfilled)
      .addCase(removeFromCart.rejected, (state, action) => {
        const pId = action.payload || action.meta?.arg;
        state.items = state.items.filter((i) => (i.product?._id || i.product?.id || i.id || i._id || i.productId) !== pId);
        state.cartItems = state.items;
        state.subtotal = calculateTotals(state.items).subtotal;
        state.summary = calculateTotals(state.items);
        syncStorage(state.items);
      });
  }
});

export const { clearCart, localAddToCart } = cartSlice.actions;
export default cartSlice.reducer;
