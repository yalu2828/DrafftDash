import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import versionService from "../../services/versionService";

export const fetchDocumentVersions = createAsyncThunk(
  "versions/fetchDocumentVersions",
  async (documentId, { rejectWithValue }) => {
    try {
      return await versionService.getDocumentVersions(documentId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch versions"
      );
    }
  }
);

export const fetchVersionById = createAsyncThunk(
  "versions/fetchVersionById",
  async (versionId, { rejectWithValue }) => {
    try {
      return await versionService.getVersionById(versionId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Version not found"
      );
    }
  }
);

export const saveVersion = createAsyncThunk(
  "versions/saveVersion",
  async (versionData, { rejectWithValue }) => {
    try {
      return await versionService.saveVersion(versionData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Version save failed"
      );
    }
  }
);

export const compareVersions = createAsyncThunk(
  "versions/compareVersions",
  async ({ documentId, versionA, versionB }, { rejectWithValue }) => {
    try {
      return await versionService.compareVersions(
        documentId,
        versionA,
        versionB
      );
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Comparison failed"
      );
    }
  }
);

export const restoreVersion = createAsyncThunk(
  "versions/restoreVersion",
  async (versionId, { rejectWithValue }) => {
    try {
      return await versionService.restoreVersion(versionId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Restore failed"
      );
    }
  }
);

const initialState = {
  versions: [],
  selectedVersion: null,
  comparison: null,
  loading: false,
  success: false,
  error: null
};

const versionSlice = createSlice({
  name: "versions",
  initialState,

  reducers: {
    clearVersionError: (state) => {
      state.error = null;
    },

    clearVersionSuccess: (state) => {
      state.success = false;
    },

    clearSelectedVersion: (state) => {
      state.selectedVersion = null;
    },

    clearVersionComparison: (state) => {
      state.comparison = null;
    }
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchDocumentVersions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchDocumentVersions.fulfilled, (state, action) => {
        state.loading = false;
        state.versions = action.payload;
      })

      .addCase(fetchDocumentVersions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchVersionById.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchVersionById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedVersion = action.payload;
      })

      .addCase(fetchVersionById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(saveVersion.pending, (state) => {
        state.loading = true;
        state.success = false;
      })

      .addCase(saveVersion.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.versions.unshift(action.payload);
        state.selectedVersion = action.payload;
      })

      .addCase(saveVersion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(compareVersions.pending, (state) => {
        state.loading = true;
      })

      .addCase(compareVersions.fulfilled, (state, action) => {
        state.loading = false;
        state.comparison = action.payload;
      })

      .addCase(compareVersions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(restoreVersion.pending, (state) => {
        state.loading = true;
      })

      .addCase(restoreVersion.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.selectedVersion = action.payload;
      })

      .addCase(restoreVersion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const {
  clearVersionError,
  clearVersionSuccess,
  clearSelectedVersion,
  clearVersionComparison
} = versionSlice.actions;

export default versionSlice.reducer;