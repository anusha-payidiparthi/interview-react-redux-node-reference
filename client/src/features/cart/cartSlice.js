import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '../../lib/apiClient.js';

export const fetchCart = createAsyncThunk('cart/fetchCart', async (_, thunkApi) => {
  const token = thunkApi.getState().auth.token;
  if (!token) return { items: [], summary: { totalItems: 0, subtotal: 0 } };
  return apiRequest('/api/cart', { token });
});

export const addProductToCart = createAsyncThunk('cart/addProductToCart', async (productId, thunkApi) => {
  const token = thunkApi.getState().auth.token;
  return apiRequest('/api/cart/items', {
    method: 'POST',
    token,
    body: { productId, quantity: 1 }
  });
});

export const removeProductFromCart = createAsyncThunk('cart/removeProductFromCart', async (productId, thunkApi) => {
  const token = thunkApi.getState().auth.token;
  return apiRequest(`/api/cart/items/${productId}`, {
    method: 'DELETE',
    token
  });
});

const emptySummary = { totalItems: 0, subtotal: 0 };

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    summary: emptySummary,
    status: 'idle',
    error: null
  },
  reducers: {
    cartClearedLocally(state) {
      state.items = [];
      state.summary = emptySummary;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    const applyCart = (state, action) => {
      state.status = 'succeeded';
      state.items = action.payload.items;
      state.summary = action.payload.summary;
    };

    builder
      .addCase(fetchCart.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCart.fulfilled, applyCart)
      .addCase(addProductToCart.fulfilled, applyCart)
      .addCase(removeProductFromCart.fulfilled, applyCart)
      .addMatcher(
        (action) => action.type.startsWith('cart/') && action.type.endsWith('/rejected'),
        (state, action) => {
          state.status = 'failed';
          state.error = action.error.message;
        }
      );
  }
});

export const { cartClearedLocally } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;

export const selectCartItems = (state) => state.cart.items;
export const selectCartSummary = (state) => state.cart.summary;
export const selectFormattedSubtotal = createSelector([selectCartSummary], (summary) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(summary.subtotal);
});
