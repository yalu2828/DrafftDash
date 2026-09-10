import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import workspaceService from '../../services/workspaceService';

export const fetchWorkspaces = createAsyncThunk('workspaces/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await workspaceService.getAll();
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch workspaces');
  }
});

export const createWorkspace = createAsyncThunk('workspaces/create', async (dto, { rejectWithValue }) => {
  try {
    return await workspaceService.create(dto);
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to create workspace');
  }
});

export const fetchWorkspaceSummary = createAsyncThunk('workspaces/fetchSummary', async (id, { rejectWithValue }) => {
  try {
    return await workspaceService.getSummary(id);
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch workspace summary');
  }
});

export const archiveWorkspace = createAsyncThunk('workspaces/archive', async (id, { rejectWithValue }) => {
  try {
    await workspaceService.archive(id);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to archive workspace');
  }
});

const workspaceSlice = createSlice({
  name: 'workspaces',
  initialState: {
    items: [],
    selectedItem: null,
    summary: null,
    filterByStatus: '',
    searchQuery: '',
    loading: false,
    error: null,
  },
  reducers: {
    setWorkspaceFilter(state, action) {
      state.filterByStatus = action.payload;
    },
    setWorkspaceSearch(state, action) {
      state.searchQuery = action.payload;
    },
    clearWorkspaceError(state) {
      state.error = null;
    },
    setSelectedWorkspace(state, action) {
      state.selectedItem = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkspaces.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWorkspaces.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchWorkspaces.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createWorkspace.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(fetchWorkspaceSummary.fulfilled, (state, action) => {
        state.summary = action.payload;
      })
      .addCase(archiveWorkspace.fulfilled, (state, action) => {
        state.items = state.items.filter((ws) => ws.id !== action.payload);
      });
  },
});

export const { setWorkspaceFilter, setWorkspaceSearch, clearWorkspaceError, setSelectedWorkspace } = workspaceSlice.actions;
export default workspaceSlice.reducer;