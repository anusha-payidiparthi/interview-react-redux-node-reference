import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from '../features/auth/authSlice.js';
import { cartReducer } from '../features/cart/cartSlice.js';
import { productsReducer } from '../features/products/productsSlice.js';
import { usersReducer } from '../features/users/usersSlice.js';

// configureStore includes good defaults:
// - Redux DevTools in development
// - thunk middleware
// - immutability and serializability checks
export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    cart: cartReducer,
    users: usersReducer
  }
});

export const selectAppStateSnapshot = (state) => ({
  auth: state.auth.status,
  products: state.products.status,
  cartItems: state.cart.items.length
});
