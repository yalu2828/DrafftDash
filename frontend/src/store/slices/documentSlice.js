import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import documentService from "../../services/documentService";

export const fetchDocuments = createAsyncThunk(
  "documents/fetchDocuments",
  async (workspaceId, { rejectWithValue }) => {
    try {
      return await documentService.getAll(workspaceId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch documents"
      );
    }
  }
);

export const fetchDocumentById = createAsyncThunk(
  "documents/fetchDocumentById",
  async (documentId, { rejectWithValue }) => {
    try {
      return await documentService.getById(documentId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Document not found"
      );
    }
  }
);

export const createDocument = createAsyncThunk(
  "documents/createDocument",
  async (documentData, { rejectWithValue }) => {
    try {
      return await documentService.create(documentData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Document creation failed"
      );
    }
  }
);

export const updateDocument = createAsyncThunk(
  "documents/updateDocument",
  async ({ id, documentData }, { rejectWithValue }) => {
    try {
      return await documentService.update(id, documentData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Document update failed"
      );
    }
  }
);

export const submitDocument = createAsyncThunk(
  "documents/submitDocument",
  async (documentId, { rejectWithValue }) => {
    try {
      return await documentService.submit(documentId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Submission failed"
      );
    }
  }
);

export const retractDocument = createAsyncThunk(
  "documents/retractDocument",
  async (documentId, { rejectWithValue }) => {
    try {
      return await documentService.retract(documentId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Retraction failed"
      );
    }
  }
);

export const archiveDocument = createAsyncThunk(
  "documents/archiveDocument",
  async (documentId, { rejectWithValue }) => {
    try {
      await documentService.archive(documentId);
      return documentId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Archive failed"
      );
    }
  }
);

const initialState = {
  documents: [],
  selectedDocument: null,
  searchTerm: "",
  filterStatus: "ALL",
  loading: false,
  success: false,
  error: null
};

const documentSlice = createSlice({
  name: "documents",
  initialState,
  reducers: {
    setDocumentSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },

    setDocumentFilterStatus: (state, action) => {
      state.filterStatus = action.payload;
    },

    clearDocumentError: (state) => {
      state.error = null;
    },

    clearDocumentSuccess: (state) => {
      state.success = false;
    },

    clearSelectedDocument: (state) => {
      state.selectedDocument = null;
    }
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchDocuments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchDocuments.fulfilled, (state, action) => {
        state.loading = false;
        state.documents = action.payload;
      })

      .addCase(fetchDocuments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchDocumentById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchDocumentById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedDocument = action.payload;
      })

      .addCase(fetchDocumentById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(createDocument.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      .addCase(createDocument.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.documents.unshift(action.payload);
      })

      .addCase(createDocument.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateDocument.pending, (state) => {
        state.loading = true;
      })

      .addCase(updateDocument.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.documents = state.documents.map((document) =>
          document.id === action.payload.id ? action.payload : document
        );

        state.selectedDocument = action.payload;
      })

      .addCase(updateDocument.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(submitDocument.fulfilled, (state, action) => {
        state.success = true;

        state.documents = state.documents.map((document) =>
          document.id === action.payload.id ? action.payload : document
        );

        state.selectedDocument = action.payload;
      })

      .addCase(retractDocument.fulfilled, (state, action) => {
        state.success = true;

        state.documents = state.documents.map((document) =>
          document.id === action.payload.id ? action.payload : document
        );

        state.selectedDocument = action.payload;
      })

      .addCase(archiveDocument.fulfilled, (state, action) => {
        state.success = true;

        state.documents = state.documents.filter(
          (document) => document.id !== action.payload
        );

        if (state.selectedDocument?.id === action.payload) {
          state.selectedDocument = null;
        }
      })

      .addMatcher(
        (action) =>
          action.type.startsWith("documents/") &&
          action.type.endsWith("/pending"),
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addMatcher(
        (action) =>
          action.type.startsWith("documents/") &&
          action.type.endsWith("/rejected"),
        (state, action) => {
          state.loading = false;
          state.error = action.payload;
        }
      );
  }
});

export const {
  setDocumentSearchTerm,
  setDocumentFilterStatus,
  clearDocumentError,
  clearDocumentSuccess,
  clearSelectedDocument
} = documentSlice.actions;

export default documentSlice.reducer;