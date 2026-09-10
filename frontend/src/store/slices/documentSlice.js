// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import documentService from '../../services/documentService';

// export const fetchDocuments = createAsyncThunk(
//   'documents/fetchAll',
//   async (workspaceId, { rejectWithValue }) => {
//     try {
//       const data = await documentService.getAll(workspaceId);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch documents');
//     }
//   }
// );

// export const createDocument = createAsyncThunk(
//   'documents/create',
//   async (dto, { rejectWithValue }) => {
//     try {
//       const data = await documentService.create(dto);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to create document');
//     }
//   }
// );

// export const updateDocument = createAsyncThunk(
//   'documents/update',
//   async ({ id, dto }, { rejectWithValue }) => {
//     try {
//       const data = await documentService.update(id, dto);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to update document');
//     }
//   }
// );

// export const submitDocument = createAsyncThunk(
//   'documents/submit',
//   async (id, { rejectWithValue }) => {
//     try {
//       const data = await documentService.submit(id);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to submit document');
//     }
//   }
// );

// export const retractDocument = createAsyncThunk(
//   'documents/retract',
//   async (id, { rejectWithValue }) => {
//     try {
//       const data = await documentService.retract(id);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to retract document');
//     }
//   }
// );

// export const archiveDocument = createAsyncThunk(
//   'documents/archive',
//   async (id, { rejectWithValue }) => {
//     try {
//       await documentService.archive(id);
//       return id;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to archive document');
//     }
//   }
// );

// const initialState = {
//   items: [],
//   selectedItem: null,
//   filterByStatus: '',
//   searchQuery: '',
//   loading: false,
//   error: null
// };

// const documentSlice = createSlice({
//   name: 'documents',
//   initialState,
//   reducers: {
//     setDocumentFilter: (state, action) => {
//       state.filterByStatus = action.payload;
//     },
//     setDocumentSearch: (state, action) => {
//       state.searchQuery = action.payload;
//     },
//     clearDocumentError: (state) => {
//       state.error = null;
//     },
//     setSelectedDocument: (state, action) => {
//       state.selectedItem = action.payload;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       // fetchDocuments
//       .addCase(fetchDocuments.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchDocuments.fulfilled, (state, action) => {
//         state.loading = false;
//         state.items = action.payload || [];
//       })
//       .addCase(fetchDocuments.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Failed to fetch documents';
//       })
//       // createDocument
//       .addCase(createDocument.fulfilled, (state, action) => {
//         if (action.payload) {
//           state.items.unshift(action.payload);
//         }
//       })
//       // updateDocument
//       .addCase(updateDocument.fulfilled, (state, action) => {
//         const updated = action.payload;
//         if (updated) {
//           const idx = state.items.findIndex((d) => d.id === updated.id);
//           if (idx !== -1) state.items[idx] = updated;
//           if (state.selectedItem && state.selectedItem.id === updated.id) {
//             state.selectedItem = updated;
//           }
//         }
//       })
//       // submitDocument
//       .addCase(submitDocument.fulfilled, (state, action) => {
//         const updated = action.payload;
//         const id = updated?.id || action.meta?.arg;
//         const idx = state.items.findIndex((d) => d.id === id);
//         if (idx !== -1) {
//           state.items[idx] = updated || { ...state.items[idx], currentStatus: 'IN_REVIEW' };
//         }
//         if (state.selectedItem && state.selectedItem.id === id) {
//           state.selectedItem = updated || { ...state.selectedItem, currentStatus: 'IN_REVIEW' };
//         }
//       })
//       // retractDocument
//       .addCase(retractDocument.fulfilled, (state, action) => {
//         const updated = action.payload;
//         const id = updated?.id || action.meta?.arg;
//         const idx = state.items.findIndex((d) => d.id === id);
//         if (idx !== -1) {
//           state.items[idx] = updated || { ...state.items[idx], currentStatus: 'DRAFT' };
//         }
//         if (state.selectedItem && state.selectedItem.id === id) {
//           state.selectedItem = updated || { ...state.selectedItem, currentStatus: 'DRAFT' };
//         }
//       })
//       // archiveDocument
//       .addCase(archiveDocument.fulfilled, (state, action) => {
//         state.items = state.items.filter((d) => d.id !== action.payload);
//       });
//   }
// });

// export const {
//   setDocumentFilter,
//   setDocumentSearch,
//   clearDocumentError,
//   setSelectedDocument
// } = documentSlice.actions;

// export default documentSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import documentService from '../../services/documentService';

export const fetchDocuments = createAsyncThunk(
  'documents/fetchAll',
  async (workspaceId, { rejectWithValue }) => {
    try {
      const data = await documentService.getAll(workspaceId);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch documents');
    }
  }
);

export const createDocument = createAsyncThunk(
  'documents/create',
  async (dto, { rejectWithValue }) => {
    try {
      const data = await documentService.create(dto);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to create document');
    }
  }
);

export const updateDocument = createAsyncThunk(
  'documents/update',
  async ({ id, dto }, { rejectWithValue }) => {
    try {
      const data = await documentService.update(id, dto);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to update document');
    }
  }
);

export const submitDocument = createAsyncThunk(
  'documents/submit',
  async (id, { rejectWithValue }) => {
    try {
      const data = await documentService.submit(id);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to submit document');
    }
  }
);

export const retractDocument = createAsyncThunk(
  'documents/retract',
  async (id, { rejectWithValue }) => {
    try {
      const data = await documentService.retract(id);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to retract document');
    }
  }
);

export const archiveDocument = createAsyncThunk(
  'documents/archive',
  async (id, { rejectWithValue }) => {
    try {
      await documentService.archive(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to archive document');
    }
  }
);

const initialState = {
  items: [],
  selectedItem: null,
  filterByStatus: '',
  searchQuery: '',
  loading: false,
  error: null
};

const documentSlice = createSlice({
  name: 'documents',
  initialState,
  reducers: {
    setDocumentFilter: (state, action) => {
      state.filterByStatus = action.payload;
    },
    setDocumentSearch: (state, action) => {
      state.searchQuery = action.payload;
    },
    clearDocumentError: (state) => {
      state.error = null;
    },
    setSelectedDocument: (state, action) => {
      state.selectedItem = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // fetchDocuments
      .addCase(fetchDocuments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDocuments.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload || [];
      })
      .addCase(fetchDocuments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch documents';
      })
      // createDocument
      .addCase(createDocument.fulfilled, (state, action) => {
        if (action.payload) {
          state.items.unshift(action.payload);
        }
      })
      // updateDocument
      .addCase(updateDocument.fulfilled, (state, action) => {
        const updated = action.payload;
        if (updated) {
          const idx = state.items.findIndex((d) => d.id === updated.id);
          if (idx !== -1) state.items[idx] = updated;
          if (state.selectedItem && state.selectedItem.id === updated.id) {
            state.selectedItem = updated;
          }
        }
      })
      // submitDocument
      .addCase(submitDocument.fulfilled, (state, action) => {
        const updated = action.payload;
        const id = updated?.id || action.meta?.arg;
        const idx = state.items.findIndex((d) => d.id === id);
        if (idx !== -1) {
          state.items[idx] = updated || { ...state.items[idx], currentStatus: 'IN_REVIEW' };
        }
        if (state.selectedItem && state.selectedItem.id === id) {
          state.selectedItem = updated || { ...state.selectedItem, currentStatus: 'IN_REVIEW' };
        }
      })
      // retractDocument
      .addCase(retractDocument.fulfilled, (state, action) => {
        const updated = action.payload;
        const id = updated?.id || action.meta?.arg;
        const idx = state.items.findIndex((d) => d.id === id);
        if (idx !== -1) {
          state.items[idx] = updated || { ...state.items[idx], currentStatus: 'DRAFT' };
        }
        if (state.selectedItem && state.selectedItem.id === id) {
          state.selectedItem = updated || { ...state.selectedItem, currentStatus: 'DRAFT' };
        }
      })
      // archiveDocument
      .addCase(archiveDocument.fulfilled, (state, action) => {
        state.items = state.items.filter((d) => d.id !== action.payload);
      });
  }
});

export const {
  setDocumentFilter,
  setDocumentSearch,
  clearDocumentError,
  setSelectedDocument
} = documentSlice.actions;

export default documentSlice.reducer;