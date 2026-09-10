// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import authService from '../../services/authService';

// export const loginUser = createAsyncThunk(
//   'auth/login',
//   async (dto, { rejectWithValue }) => {
//     try {
//       const data = await authService.login(dto);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Login failed');
//     }
//   }
// );

// export const registerUser = createAsyncThunk(
//   'auth/register',
//   async (dto, { rejectWithValue }) => {
//     try {
//       const data = await authService.register(dto);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Registration failed');
//     }
//   }
// );

// export const fetchAllUsers = createAsyncThunk(
//   'auth/fetchAllUsers',
//   async (_, { rejectWithValue }) => {
//     try {
//       const data = await authService.getAllUsers();
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch users');
//     }
//   }
// );

// const initialState = {
//   token: typeof window !== 'undefined' && window.localStorage ? (localStorage.getItem('auth_token') || localStorage.getItem('draftdash_token')) : null,
//   username: typeof window !== 'undefined' && window.localStorage ? localStorage.getItem('draftdash_username') : null,
//   role: typeof window !== 'undefined' && window.localStorage ? localStorage.getItem('draftdash_role') : null,
//   userId: typeof window !== 'undefined' && window.localStorage ? localStorage.getItem('draftdash_userId') : null,
//   allUsers: [],
//   loading: false,
//   error: null
// };

// const authSlice = createSlice({
//   name: 'auth',
//   initialState,
//   reducers: {
//     logout: (state) => {
//       state.token = null;
//       state.username = null;
//       state.role = null;
//       state.userId = null;
//       state.allUsers = [];
//       state.loading = false;
//       state.error = null;
//       if (typeof window !== 'undefined' && window.localStorage) {
//         localStorage.removeItem('auth_token');
//         localStorage.removeItem('draftdash_token');
//         localStorage.removeItem('draftdash_username');
//         localStorage.removeItem('draftdash_role');
//         localStorage.removeItem('draftdash_userId');
//       }
//     },
//     clearAuthError: (state) => {
//       state.error = null;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       // loginUser
//       .addCase(loginUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.token = action.payload.token || null;
//         state.username = action.payload.username || null;
//         state.role = action.payload.role || null;
//         state.userId = action.payload.userId || action.payload.userid || null;
//         if (typeof window !== 'undefined' && window.localStorage) {
//           if (action.payload.token) {
//             localStorage.setItem('auth_token', action.payload.token);
//             localStorage.setItem('draftdash_token', action.payload.token);
//           }
//           if (action.payload.username) localStorage.setItem('draftdash_username', action.payload.username);
//           if (action.payload.role) localStorage.setItem('draftdash_role', action.payload.role);
//           if (action.payload.userId) localStorage.setItem('draftdash_userId', action.payload.userId);
//         }
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Login failed';
//       })
//       // registerUser
//       .addCase(registerUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(registerUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.token = action.payload.token || null;
//         state.username = action.payload.username || null;
//         state.role = action.payload.role || null;
//         state.userId = action.payload.userId || action.payload.userid || null;
//         if (typeof window !== 'undefined' && window.localStorage) {
//           if (action.payload.token) {
//             localStorage.setItem('auth_token', action.payload.token);
//             localStorage.setItem('draftdash_token', action.payload.token);
//           }
//           if (action.payload.username) localStorage.setItem('draftdash_username', action.payload.username);
//           if (action.payload.role) localStorage.setItem('draftdash_role', action.payload.role);
//           if (action.payload.userId) localStorage.setItem('draftdash_userId', action.payload.userId);
//         }
//       })
//       .addCase(registerUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Registration failed';
//       })
//       // fetchAllUsers
//       .addCase(fetchAllUsers.fulfilled, (state, action) => {
//         state.allUsers = action.payload || [];
//       });
//   }
// });

// export const { logout, clearAuthError } = authSlice.actions;
// export default authSlice.reducer;


import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import authService from '../../services/authService';

export const loginUser = createAsyncThunk(
  'auth/login',
  async (dto, { rejectWithValue }) => {
    try {
      const data = await authService.login(dto);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Login failed');
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (dto, { rejectWithValue }) => {
    try {
      const data = await authService.register(dto);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Registration failed');
    }
  }
);

export const fetchAllUsers = createAsyncThunk(
  'auth/fetchAllUsers',
  async (_, { rejectWithValue }) => {
    try {
      const data = await authService.getAllUsers();
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch users');
    }
  }
);

const initialState = {
  token: typeof window !== 'undefined' && window.localStorage ? (localStorage.getItem('auth_token') || localStorage.getItem('draftdash_token')) : null,
  username: typeof window !== 'undefined' && window.localStorage ? localStorage.getItem('draftdash_username') : null,
  role: typeof window !== 'undefined' && window.localStorage ? localStorage.getItem('draftdash_role') : null,
  userId: typeof window !== 'undefined' && window.localStorage ? localStorage.getItem('draftdash_userId') : null,
  allUsers: [],
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.username = null;
      state.role = null;
      state.userId = null;
      state.allUsers = [];
      state.loading = false;
      state.error = null;
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('draftdash_token');
        localStorage.removeItem('draftdash_username');
        localStorage.removeItem('draftdash_role');
        localStorage.removeItem('draftdash_userId');
        localStorage.removeItem('draftdash_userid');
      }
    },
    clearAuthError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // loginUser
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token || null;
        state.username = action.payload.username || null;
        state.role = action.payload.role || null;
        state.userId = action.payload.userId || action.payload.userid || null;
        if (typeof window !== 'undefined' && window.localStorage) {
          if (action.payload.token) {
            localStorage.setItem('auth_token', action.payload.token);
            localStorage.setItem('draftdash_token', action.payload.token);
          }
          if (action.payload.username) localStorage.setItem('draftdash_username', action.payload.username);
          if (action.payload.role) localStorage.setItem('draftdash_role', action.payload.role);
          if (action.payload.userId || action.payload.userid) {
            const uid = String(action.payload.userId || action.payload.userid);
            localStorage.setItem('draftdash_userId', uid);
            localStorage.setItem('draftdash_userid', uid);
          }
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Login failed';
      })
      // registerUser
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token || null;
        state.username = action.payload.username || null;
        state.role = action.payload.role || null;
        state.userId = action.payload.userId || action.payload.userid || null;
        if (typeof window !== 'undefined' && window.localStorage) {
          if (action.payload.token) {
            localStorage.setItem('auth_token', action.payload.token);
            localStorage.setItem('draftdash_token', action.payload.token);
          }
          if (action.payload.username) localStorage.setItem('draftdash_username', action.payload.username);
          if (action.payload.role) localStorage.setItem('draftdash_role', action.payload.role);
          if (action.payload.userId || action.payload.userid) {
            const uid = String(action.payload.userId || action.payload.userid);
            localStorage.setItem('draftdash_userId', uid);
            localStorage.setItem('draftdash_userid', uid);
          }
        }
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Registration failed';
      })
      // fetchAllUsers
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.allUsers = action.payload || [];
      });
  }
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;