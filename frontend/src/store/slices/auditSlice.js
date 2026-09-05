import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import auditService from "../../services/auditService";

export const fetchDocumentAuditTrail = createAsyncThunk(
  "audit/fetchDocumentAuditTrail",
  async (documentId, { rejectWithValue }) => {
    try {
      return await auditService.getDocumentAuditTrail(documentId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch audit trail"
      );
    }
  }
);

export const fetchRecentActivity = createAsyncThunk(
  "audit/fetchRecentActivity",
  async (_, { rejectWithValue }) => {
    try {
      return await auditService.getRecentActivity();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch recent activity"
      );
    }
  }
);

export const fetchWorkspaceActivity = createAsyncThunk(
  "audit/fetchWorkspaceActivity",
  async (workspaceId, { rejectWithValue }) => {
    try {
      return await auditService.getActivityByWorkspace(workspaceId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch workspace activity"
      );
    }
  }
);

export const fetchUserActivity = createAsyncThunk(
  "audit/fetchUserActivity",
  async (userId, { rejectWithValue }) => {
    try {
      return await auditService.getActivityByUser(userId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch user activity"
      );
    }
  }
);

const initialState = {
  auditTrail: [],
  recentActivity: [],
  workspaceActivity: [],
  userActivity: [],
  loading: false,
  success: false,
  error: null
};

const auditSlice = createSlice({
  name: "audit",
  initialState,

  reducers: {
    clearAuditError: (state) => {
      state.error = null;
    },

    clearAuditSuccess: (state) => {
      state.success = false;
    },

    clearAuditData: (state) => {
      state.auditTrail = [];
      state.recentActivity = [];
      state.workspaceActivity = [];
      state.userActivity = [];
    }
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchDocumentAuditTrail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchDocumentAuditTrail.fulfilled, (state, action) => {
        state.loading = false;
        state.auditTrail = action.payload;
      })

      .addCase(fetchDocumentAuditTrail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchRecentActivity.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchRecentActivity.fulfilled, (state, action) => {
        state.loading = false;
        state.recentActivity = action.payload;
      })

      .addCase(fetchRecentActivity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchWorkspaceActivity.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchWorkspaceActivity.fulfilled, (state, action) => {
        state.loading = false;
        state.workspaceActivity = action.payload;
      })

      .addCase(fetchWorkspaceActivity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchUserActivity.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchUserActivity.fulfilled, (state, action) => {
        state.loading = false;
        state.userActivity = action.payload;
      })

      .addCase(fetchUserActivity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const {
  clearAuditError,
  clearAuditSuccess,
  clearAuditData
} = auditSlice.actions;

export default auditSlice.reducer;