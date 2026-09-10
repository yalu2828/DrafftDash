import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import versionService from '../../services/versionService';

export const fetchVersionHistory = createAsyncThunk('versions/fetchHistory', async (docId, { rejectWithValue }) => {
  try {
    return await versionService.getHistory(docId);
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch versions');
  }
});

export const saveVersion = createAsyncThunk('versions/save', async (dto, { rejectWithValue }) => {
  try {
    return await versionService.save(dto);
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to save version');
  }
});

export const fetchVersionById = createAsyncThunk('versions/fetchById', async (id, { rejectWithValue }) => {
  try {
    return await versionService.getById(id);
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch version details');
  }
});

export const compareVersions = createAsyncThunk('versions/compare', async ({ docId, v1, v2 }, { rejectWithValue }) => {
  try {
    return await versionService.compare(docId, v1, v2);
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to compare versions');
  }
});

const versionSlice = createSlice({
  name: 'versions',
  initialState: {
    items: [],
    selectedItem: null,
    compareResult: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearVersions(state) {
      state.items = [];
      state.compareResult = null;
    },
    clearVersionError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchVersionHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVersionHistory.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchVersionHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(saveVersion.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(fetchVersionById.fulfilled, (state, action) => {
        state.selectedItem = action.payload;
      })
      .addCase(compareVersions.fulfilled, (state, action) => {
        state.compareResult = action.payload;
      });
  },
});

export const { clearVersions, clearVersionError } = versionSlice.actions;
export default versionSlice.reducer;