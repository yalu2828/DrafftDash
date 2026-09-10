import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import documentService from '../../services/documentService';

export const fetchDocuments = createAsyncThunk('documents/fetchAll', async (workspaceId, { rejectWithValue }) => {
  try {
    return await documentService.getAll(workspaceId);
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch documents');
  }
});

export const createDocument = createAsyncThunk('documents/create', async (dto, { rejectWithValue }) => {
  try {
    return await documentService.create(dto);
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to create document');
  }
});

export const updateDocument = createAsyncThunk('documents/update', async ({ id, dto }, { rejectWithValue }) => {
  try {
    return await documentService.update(id, dto);
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to update document');
  }
});

export const submitDocument = createAsyncThunk('documents/submit', async (id, { rejectWithValue }) => {
  try {
    return await documentService.submit(id);
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to submit document');
  }
});

export const retractDocument = createAsyncThunk('documents/retract', async (id, { rejectWithValue }) => {
  try {
    return await documentService.retract(id);
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to retract document');
  }
});

export const archiveDocument = createAsyncThunk('documents/archive', async (id, { rejectWithValue }) => {
  try {
    await documentService.archive(id);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to archive document');
  }
});

const documentSlice = createSlice({
  name: 'documents',
  initialState: {
    items: [],
    selectedItem: null,
    filterByStatus: '',
    searchQuery: '',
    loading: false,
    error: null,
  },
  reducers: {
    setDocumentFilter(state, action) {
      state.filterByStatus = action.payload;
    },
    setDocumentSearch(state, action) {
      state.searchQuery = action.payload;
    },
    clearDocumentError(state) {
      state.error = null;
    },
    setSelectedDocument(state, action) {
      state.selectedItem = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDocuments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDocuments.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchDocuments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createDocument.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateDocument.fulfilled, (state, action) => {
        const idx = state.items.findIndex(d => d.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
        if (state.selectedItem?.id === action.payload.id) state.selectedItem = action.payload;
      })
      .addCase(submitDocument.fulfilled, (state, action) => {
        const doc = state.items.find(d => d.id === action.payload.id);
        if (doc) doc.currentStatus = 'IN_REVIEW';
        if (state.selectedItem?.id === action.payload.id) state.selectedItem.currentStatus = 'IN_REVIEW';
      })
      .addCase(retractDocument.fulfilled, (state, action) => {
        const doc = state.items.find(d => d.id === action.payload.id);
        if (doc) doc.currentStatus = 'DRAFT';
      })
      .addCase(archiveDocument.fulfilled, (state, action) => {
        state.items = state.items.filter(d => d.id !== action.payload);
      });
  },
});

export const { setDocumentFilter, setDocumentSearch, clearDocumentError, setSelectedDocument } = documentSlice.actions;
export default documentSlice.reducer;