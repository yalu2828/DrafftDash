import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import workspaceService from "../../services/workspaceService";

export const fetchWorkspaces = createAsyncThunk(
  "workspaces/fetchWorkspaces",
  async (_, { rejectWithValue }) => {
    try {
      return await workspaceService.getAll();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch workspaces"
      );
    }
  }
);

export const fetchWorkspaceById = createAsyncThunk(
  "workspaces/fetchWorkspaceById",
  async (workspaceId, { rejectWithValue }) => {
    try {
      return await workspaceService.getById(workspaceId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Workspace not found"
      );
    }
  }
);

export const fetchWorkspaceSummary = createAsyncThunk(
  "workspaces/fetchWorkspaceSummary",
  async (workspaceId, { rejectWithValue }) => {
    try {
      return await workspaceService.getSummary(workspaceId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Summary unavailable"
      );
    }
  }
);

export const createWorkspace = createAsyncThunk(
  "workspaces/createWorkspace",
  async (workspaceData, { rejectWithValue }) => {
    try {
      return await workspaceService.create(workspaceData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Workspace creation failed"
      );
    }
  }
);

export const inviteWorkspaceMember = createAsyncThunk(
  "workspaces/inviteWorkspaceMember",
  async ({ workspaceId, member }, { rejectWithValue }) => {
    try {
      return await workspaceService.inviteMember(workspaceId, member);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Member invitation failed"
      );
    }
  }
);

export const archiveWorkspace = createAsyncThunk(
  "workspaces/archiveWorkspace",
  async (workspaceId, { rejectWithValue }) => {
    try {
      await workspaceService.archive(workspaceId);
      return workspaceId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Archive failed"
      );
    }
  }
);

const initialState = {
  workspaces: [],
  selectedWorkspace: null,
  summary: null,
  searchTerm: "",
  filterStatus: "ALL",
  loading: false,
  success: false,
  error: null
};

const workspaceSlice = createSlice({
  name: "workspaces",
  initialState,

  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },

    setFilterStatus: (state, action) => {
      state.filterStatus = action.payload;
    },

    clearWorkspaceError: (state) => {
      state.error = null;
    },

    clearWorkspaceSuccess: (state) => {
      state.success = false;
    },

    clearSelectedWorkspace: (state) => {
      state.selectedWorkspace = null;
      state.summary = null;
    }
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchWorkspaces.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchWorkspaces.fulfilled, (state, action) => {
        state.loading = false;
        state.workspaces = action.payload;
      })

      .addCase(fetchWorkspaces.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchWorkspaceById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchWorkspaceById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedWorkspace = action.payload;
      })

      .addCase(fetchWorkspaceById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchWorkspaceSummary.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchWorkspaceSummary.fulfilled, (state, action) => {
        state.loading = false;
        state.summary = action.payload;
      })

      .addCase(fetchWorkspaceSummary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(createWorkspace.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      .addCase(createWorkspace.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.workspaces.unshift(action.payload);
      })

      .addCase(createWorkspace.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(inviteWorkspaceMember.pending, (state) => {
        state.loading = true;
      })

      .addCase(inviteWorkspaceMember.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })

      .addCase(inviteWorkspaceMember.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(archiveWorkspace.pending, (state) => {
        state.loading = true;
      })

      .addCase(archiveWorkspace.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.workspaces = state.workspaces.filter(
          (workspace) => workspace.id !== action.payload
        );
      })

      .addCase(archiveWorkspace.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const {
  setSearchTerm,
  setFilterStatus,
  clearWorkspaceError,
  clearWorkspaceSuccess,
  clearSelectedWorkspace
} = workspaceSlice.actions;

export default workspaceSlice.reducer;