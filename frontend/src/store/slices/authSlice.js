import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import authService from '../../services/authService';

export const loginUser = createAsyncThunk('auth/login', async (dto, { rejectWithValue }) => {
  try {
    const data = await authService.login(dto);
    localStorage.setItem('draftdash_token', data.token);
    localStorage.setItem('draftdash_username', data.username);
    localStorage.setItem('draftdash_role', data.role);
    localStorage.setItem('draftdash_userid', data.userId);
    return data;
  } catch (err) {
    const message = err.response?.data?.message || err.response?.data?.error || err.message || 'Login failed';
    return rejectWithValue(message);
  }
});

export const registerUser = createAsyncThunk('auth/register', async (dto, { rejectWithValue }) => {
  try {
    const data = await authService.register(dto);
    localStorage.setItem('draftdash_token', data.token);
    localStorage.setItem('draftdash_username', data.username);
    localStorage.setItem('draftdash_role', data.role);
    localStorage.setItem('draftdash_userid', data.userId);
    return data;
  } catch (err) {
    const message = err.response?.data?.message || err.response?.data?.error || err.message || 'Registration failed';
    return rejectWithValue(message);
  }
});

export const fetchAllUsers = createAsyncThunk('auth/fetchAllUsers', async (_, { rejectWithValue }) => {
  try {
    return await authService.getAllUsers();
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch users');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: localStorage.getItem('draftdash_token') || null,
    username: localStorage.getItem('draftdash_username') || null,
    role: localStorage.getItem('draftdash_role') || null,
    userId: localStorage.getItem('draftdash_userid') || null,
    allUsers: [],
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.token = null;
      state.username = null;
      state.role = null;
      state.userId = null;
      state.allUsers = [];
      localStorage.removeItem('draftdash_token');
      localStorage.removeItem('draftdash_username');
      localStorage.removeItem('draftdash_role');
      localStorage.removeItem('draftdash_userid');
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.username = action.payload.username;
        state.role = action.payload.role;
        state.userId = action.payload.userId;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.username = action.payload.username;
        state.role = action.payload.role;
        state.userId = action.payload.userId;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.allUsers = action.payload;
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;