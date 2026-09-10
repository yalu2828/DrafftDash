import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import auditService from '../../services/auditService';

export const fetchDocumentAuditTrail = createAsyncThunk('audit/fetchForDocument', async (docId, { rejectWithValue }) => {
  try {
    return await auditService.getDocumentTrail(docId);
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch audit trail');
  }
});

export const fetchRecentActivity = createAsyncThunk('audit/fetchRecent', async (_, { rejectWithValue }) => {
  try {
    return await auditService.getRecentActivity();
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch recent platform activity');
  }
});

const auditSlice = createSlice({
  name: 'audit',
  initialState: {
    items: [],
    recentActivity: [],
    selectedItem: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearAuditError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDocumentAuditTrail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDocumentAuditTrail.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchRecentActivity.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRecentActivity.fulfilled, (state, action) => {
        state.loading = false;
        state.recentActivity = action.payload;
      });
  },
});

export const { clearAuditError } = auditSlice.actions;
export default auditSlice.reducer;