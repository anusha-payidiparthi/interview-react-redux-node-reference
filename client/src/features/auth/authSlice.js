import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '../../lib/apiClient.js';

const storedSession = JSON.parse(window.localStorage.getItem('interview-session') || 'null');

export const login = createAsyncThunk('auth/login', async (email) => {
  return apiRequest('/api/auth/login', {
    method: 'POST',
    body: { email }
  });
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: storedSession?.user || null,
    token: storedSession?.token || null,
    status: 'idle',
    error: null
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.status = 'idle';
      state.error = null;
      window.localStorage.removeItem('interview-session');
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
        window.localStorage.setItem('interview-session', JSON.stringify(action.payload));
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

export const { logout } = authSlice.actions;
export const authReducer = authSlice.reducer;

export const selectCurrentUser = (state) => state.auth.user;
export const selectAuthToken = (state) => state.auth.token;
export const selectIsAdmin = (state) => state.auth.user?.role === 'admin';
