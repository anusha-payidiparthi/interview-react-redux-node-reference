import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { apiRequest, toQueryString } from '../../lib/apiClient.js';

export const fetchProducts = createAsyncThunk('products/fetchProducts', async (filters, thunkApi) => {
  const query = toQueryString(filters);
  return apiRequest(`/api/products?${query}`, { signal: thunkApi.signal });
});

export const updateProduct = createAsyncThunk('products/updateProduct', async ({ id, patch }, thunkApi) => {
  const token = thunkApi.getState().auth.token;
  return apiRequest(`/api/products/${id}`, {
    method: 'PATCH',
    token,
    body: patch
  });
});

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    entities: {},
    ids: [],
    meta: null,
    filters: {
      search: '',
      category: 'all',
      sort: 'rating'
    },
    selectedProductId: null,
    status: 'idle',
    error: null
  },
  reducers: {
    filtersChanged(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
    productSelected(state, action) {
      state.selectedProductId = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.entities = Object.fromEntries(action.payload.items.map((product) => [product.id, product]));
        state.ids = action.payload.items.map((product) => product.id);
        state.meta = action.payload.meta;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.entities[action.payload.id] = action.payload;
      });
  }
});

export const { filtersChanged, productSelected } = productsSlice.actions;
export const productsReducer = productsSlice.reducer;

export const selectProductsState = (state) => state.products;
export const selectProductFilters = (state) => state.products.filters;
export const selectProducts = createSelector([selectProductsState], (products) => {
  return products.ids.map((id) => products.entities[id]);
});
export const selectSelectedProduct = createSelector([selectProductsState], (products) => {
  return products.selectedProductId ? products.entities[products.selectedProductId] : null;
});
export const selectCategories = () => ['all', 'books', 'courses'];
