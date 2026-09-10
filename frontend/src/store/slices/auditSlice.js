// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import auditService from '../../services/auditService';

// export const fetchDocumentAuditTrail = createAsyncThunk(
//   'audit/fetchForDocument',
//   async (docId, { rejectWithValue }) => {
//     try {
//       const data = await auditService.getDocumentTrail(docId);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch audit trail');
//     }
//   }
// );

// export const fetchRecentActivity = createAsyncThunk(
//   'audit/fetchRecent',
//   async (_, { rejectWithValue }) => {
//     try {
//       const data = await auditService.getRecentActivity();
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch recent activity');
//     }
//   }
// );

// const initialState = {
//   items: [],
//   recentActivity: [],
//   selectedItem: null,
//   loading: false,
//   error: null
// };

// const auditSlice = createSlice({
//   name: 'audit',
//   initialState,
//   reducers: {
//     clearAuditError: (state) => {
//       state.error = null;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       // fetchDocumentAuditTrail
//       .addCase(fetchDocumentAuditTrail.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchDocumentAuditTrail.fulfilled, (state, action) => {
//         state.loading = false;
//         state.items = action.payload || [];
//       })
//       .addCase(fetchDocumentAuditTrail.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Failed to fetch audit trail';
//       })
//       // fetchRecentActivity
//       .addCase(fetchRecentActivity.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchRecentActivity.fulfilled, (state, action) => {
//         state.loading = false;
//         state.recentActivity = action.payload || [];
//       })
//       .addCase(fetchRecentActivity.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Failed to fetch recent activity';
//       });
//   }
// });

// export const { clearAuditError } = auditSlice.actions;
// export default auditSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import auditService from '../../services/auditService';

export const fetchDocumentAuditTrail = createAsyncThunk(
  'audit/fetchForDocument',
  async (docId, { rejectWithValue }) => {
    try {
      const data = await auditService.getDocumentTrail(docId);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch audit trail');
    }
  }
);

export const fetchRecentActivity = createAsyncThunk(
  'audit/fetchRecent',
  async (_, { rejectWithValue }) => {
    try {
      const data = await auditService.getRecentActivity();
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch recent activity');
    }
  }
);

const initialState = {
  items: [],
  recentActivity: [],
  selectedItem: null,
  loading: false,
  error: null
};

const auditSlice = createSlice({
  name: 'audit',
  initialState,
  reducers: {
    clearAuditError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // fetchDocumentAuditTrail
      .addCase(fetchDocumentAuditTrail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDocumentAuditTrail.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload || [];
      })
      .addCase(fetchDocumentAuditTrail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch audit trail';
      })
      // fetchRecentActivity
      .addCase(fetchRecentActivity.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecentActivity.fulfilled, (state, action) => {
        state.loading = false;
        state.recentActivity = action.payload || [];
      })
      .addCase(fetchRecentActivity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch recent activity';
      });
  }
});

export const { clearAuditError } = auditSlice.actions;
export default auditSlice.reducer;