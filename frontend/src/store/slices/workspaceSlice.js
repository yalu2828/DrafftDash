// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import workspaceService from '../../services/workspaceService';

// export const fetchWorkspaces = createAsyncThunk(
//   'workspaces/fetchAll',
//   async (_, { rejectWithValue }) => {
//     try {
//       const data = await workspaceService.getAll();
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch workspaces');
//     }
//   }
// );

// export const createWorkspace = createAsyncThunk(
//   'workspaces/create',
//   async (dto, { rejectWithValue }) => {
//     try {
//       const data = await workspaceService.create(dto);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to create workspace');
//     }
//   }
// );

// export const fetchWorkspaceSummary = createAsyncThunk(
//   'workspaces/fetchSummary',
//   async (id, { rejectWithValue }) => {
//     try {
//       const data = await workspaceService.getSummary(id);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch workspace summary');
//     }
//   }
// );

// export const archiveWorkspace = createAsyncThunk(
//   'workspaces/archive',
//   async (id, { rejectWithValue }) => {
//     try {
//       await workspaceService.archive(id);
//       return id;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to archive workspace');
//     }
//   }
// );

// const initialState = {
//   items: [],
//   selectedItem: null,
//   summary: null,
//   filterByStatus: '',
//   searchQuery: '',
//   loading: false,
//   error: null
// };

// const workspaceSlice = createSlice({
//   name: 'workspaces',
//   initialState,
//   reducers: {
//     setWorkspaceFilter: (state, action) => {
//       state.filterByStatus = action.payload;
//     },
//     setWorkspaceSearch: (state, action) => {
//       state.searchQuery = action.payload;
//     },
//     clearWorkspaceError: (state) => {
//       state.error = null;
//     },
//     setSelectedWorkspace: (state, action) => {
//       state.selectedItem = action.payload;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       // fetchWorkspaces
//       .addCase(fetchWorkspaces.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchWorkspaces.fulfilled, (state, action) => {
//         state.loading = false;
//         state.items = action.payload || [];
//       })
//       .addCase(fetchWorkspaces.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Failed to fetch workspaces';
//       })
//       // createWorkspace
//       .addCase(createWorkspace.fulfilled, (state, action) => {
//         if (action.payload) {
//           state.items.unshift(action.payload);
//         }
//       })
//       // fetchWorkspaceSummary
//       .addCase(fetchWorkspaceSummary.fulfilled, (state, action) => {
//         state.summary = action.payload;
//       })
//       // archiveWorkspace
//       .addCase(archiveWorkspace.fulfilled, (state, action) => {
//         state.items = state.items.filter((ws) => ws.id !== action.payload);
//       });
//   }
// });

// export const {
//   setWorkspaceFilter,
//   setWorkspaceSearch,
//   clearWorkspaceError,
//   setSelectedWorkspace
// } = workspaceSlice.actions;

// export default workspaceSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import workspaceService from '../../services/workspaceService';

export const fetchWorkspaces = createAsyncThunk(
  'workspaces/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const data = await workspaceService.getAll();
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch workspaces');
    }
  }
);

export const createWorkspace = createAsyncThunk(
  'workspaces/create',
  async (dto, { rejectWithValue }) => {
    try {
      const data = await workspaceService.create(dto);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to create workspace');
    }
  }
);

export const fetchWorkspaceSummary = createAsyncThunk(
  'workspaces/fetchSummary',
  async (id, { rejectWithValue }) => {
    try {
      const data = await workspaceService.getSummary(id);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch workspace summary');
    }
  }
);

export const archiveWorkspace = createAsyncThunk(
  'workspaces/archive',
  async (id, { rejectWithValue }) => {
    try {
      await workspaceService.archive(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to archive workspace');
    }
  }
);

const initialState = {
  items: [],
  selectedItem: null,
  summary: null,
  filterByStatus: '',
  searchQuery: '',
  loading: false,
  error: null
};

const workspaceSlice = createSlice({
  name: 'workspaces',
  initialState,
  reducers: {
    setWorkspaceFilter: (state, action) => {
      state.filterByStatus = action.payload;
    },
    setWorkspaceSearch: (state, action) => {
      state.searchQuery = action.payload;
    },
    clearWorkspaceError: (state) => {
      state.error = null;
    },
    setSelectedWorkspace: (state, action) => {
      state.selectedItem = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // fetchWorkspaces
      .addCase(fetchWorkspaces.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWorkspaces.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload || [];
      })
      .addCase(fetchWorkspaces.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch workspaces';
      })
      // createWorkspace
      .addCase(createWorkspace.fulfilled, (state, action) => {
        if (action.payload) {
          state.items.unshift(action.payload);
        }
      })
      // fetchWorkspaceSummary
      .addCase(fetchWorkspaceSummary.fulfilled, (state, action) => {
        state.summary = action.payload;
      })
      // archiveWorkspace
      .addCase(archiveWorkspace.fulfilled, (state, action) => {
        state.items = state.items.filter((ws) => ws.id !== action.payload);
      });
  }
});

export const {
  setWorkspaceFilter,
  setWorkspaceSearch,
  clearWorkspaceError,
  setSelectedWorkspace
} = workspaceSlice.actions;

export default workspaceSlice.reducer;