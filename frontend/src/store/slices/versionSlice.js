// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import versionService from '../../services/versionService';

// export const fetchVersionHistory = createAsyncThunk(
//   'versions/fetchHistory',
//   async (docId, { rejectWithValue }) => {
//     try {
//       const data = await versionService.getHistory(docId);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch version history');
//     }
//   }
// );

// export const saveVersion = createAsyncThunk(
//   'versions/save',
//   async (dto, { rejectWithValue }) => {
//     try {
//       const data = await versionService.save(dto);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to save version');
//     }
//   }
// );

// export const fetchVersionById = createAsyncThunk(
//   'versions/fetchById',
//   async (id, { rejectWithValue }) => {
//     try {
//       const data = await versionService.getById(id);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch version');
//     }
//   }
// );

// export const compareVersions = createAsyncThunk(
//   'versions/compare',
//   async ({ docId, v1, v2 }, { rejectWithValue }) => {
//     try {
//       const data = await versionService.compare(docId, v1, v2);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to compare versions');
//     }
//   }
// );

// const initialState = {
//   items: [],
//   selectedItem: null,
//   compareResult: null,
//   loading: false,
//   error: null
// };

// const versionSlice = createSlice({
//   name: 'versions',
//   initialState,
//   reducers: {
//     clearVersions: (state) => {
//       state.items = [];
//       state.compareResult = null;
//     },
//     clearVersionError: (state) => {
//       state.error = null;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       // fetchVersionHistory
//       .addCase(fetchVersionHistory.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchVersionHistory.fulfilled, (state, action) => {
//         state.loading = false;
//         state.items = action.payload || [];
//       })
//       .addCase(fetchVersionHistory.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Failed to fetch version history';
//       })
//       // saveVersion
//       .addCase(saveVersion.fulfilled, (state, action) => {
//         if (action.payload) {
//           state.items.unshift(action.payload);
//         }
//       })
//       // fetchVersionById
//       .addCase(fetchVersionById.fulfilled, (state, action) => {
//         state.selectedItem = action.payload;
//       })
//       // compareVersions
//       .addCase(compareVersions.fulfilled, (state, action) => {
//         state.compareResult = action.payload;
//       });
//   }
// });

// export const { clearVersions, clearVersionError } = versionSlice.actions;
// export default versionSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import versionService from '../../services/versionService';

export const fetchVersionHistory = createAsyncThunk(
  'versions/fetchHistory',
  async (docId, { rejectWithValue }) => {
    try {
      const data = await versionService.getHistory(docId);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch version history');
    }
  }
);

export const saveVersion = createAsyncThunk(
  'versions/save',
  async (dto, { rejectWithValue }) => {
    try {
      const data = await versionService.save(dto);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to save version');
    }
  }
);

export const fetchVersionById = createAsyncThunk(
  'versions/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const data = await versionService.getById(id);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch version');
    }
  }
);

export const compareVersions = createAsyncThunk(
  'versions/compare',
  async ({ docId, v1, v2 }, { rejectWithValue }) => {
    try {
      const data = await versionService.compare(docId, v1, v2);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to compare versions');
    }
  }
);

const initialState = {
  items: [],
  selectedItem: null,
  compareResult: null,
  loading: false,
  error: null
};

const versionSlice = createSlice({
  name: 'versions',
  initialState,
  reducers: {
    clearVersions: (state) => {
      state.items = [];
      state.compareResult = null;
    },
    clearVersionError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // fetchVersionHistory
      .addCase(fetchVersionHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVersionHistory.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload || [];
      })
      .addCase(fetchVersionHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch version history';
      })
      // saveVersion
      .addCase(saveVersion.fulfilled, (state, action) => {
        if (action.payload) {
          state.items.unshift(action.payload);
        }
      })
      // fetchVersionById
      .addCase(fetchVersionById.fulfilled, (state, action) => {
        state.selectedItem = action.payload;
      })
      // compareVersions
      .addCase(compareVersions.fulfilled, (state, action) => {
        state.compareResult = action.payload;
      });
  }
});

export const { clearVersions, clearVersionError } = versionSlice.actions;
export default versionSlice.reducer;