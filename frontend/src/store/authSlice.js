// src/store/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

// 1. Create the Async Thunk for Login
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      // Make the API call using our global axios instance
      const response = await api.post('/auth/login', credentials);
      
      // Save the user (and token) to localStorage on success
      localStorage.setItem('user', JSON.stringify(response.data));
      
      return response.data; // This becomes the `action.payload`
    } catch (error) {
      // Extract the error message directly from your Express backend
      return rejectWithValue(
        error.response?.data?.message || 'Something went wrong during login'
      );
    }
  }
);

const user = JSON.parse(localStorage.getItem('user'));

const initialState = {
  user: user ? user : null,
  isAuthenticated: !!user,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Synchronous actions go here
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.error = null;
      localStorage.removeItem('user');
    },
  },
  // 2. Handle the Async Thunk states here
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload; // The returned response.data
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload; // The rejectWithValue payload
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;