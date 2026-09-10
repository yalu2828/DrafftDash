// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import reviewService from '../../services/reviewService';

// export const fetchPendingReviews = createAsyncThunk(
//   'reviews/fetchPending',
//   async (_, { rejectWithValue }) => {
//     try {
//       const data = await reviewService.getPending();
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch pending reviews');
//     }
//   }
// );

// export const fetchAllPendingReviews = createAsyncThunk(
//   'reviews/fetchAllPending',
//   async (_, { rejectWithValue }) => {
//     try {
//       const data = await reviewService.getAllPending();
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch all pending reviews');
//     }
//   }
// );

// export const submitReviewDecision = createAsyncThunk(
//   'reviews/decide',
//   async ({ id, dto }, { rejectWithValue }) => {
//     try {
//       const data = await reviewService.decide(id, dto);
//       return { id, data };
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to submit review decision');
//     }
//   }
// );

// export const escalateReview = createAsyncThunk(
//   'reviews/escalate',
//   async (id, { rejectWithValue }) => {
//     try {
//       const data = await reviewService.escalate(id);
//       return { id, data };
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || err.message || 'Failed to escalate review');
//     }
//   }
// );

// const initialState = {
//   items: [],
//   selectedItem: null,
//   filterByStatus: '',
//   loading: false,
//   error: null
// };

// const reviewSlice = createSlice({
//   name: 'reviews',
//   initialState,
//   reducers: {
//     clearReviewError: (state) => {
//       state.error = null;
//     },
//     setSelectedReview: (state, action) => {
//       state.selectedItem = action.payload;
//     },
//     setReviewFilter: (state, action) => {
//       state.filterByStatus = action.payload;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       // fetchPendingReviews
//       .addCase(fetchPendingReviews.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchPendingReviews.fulfilled, (state, action) => {
//         state.loading = false;
//         state.items = action.payload || [];
//       })
//       .addCase(fetchPendingReviews.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Failed to fetch pending reviews';
//       })
//       // fetchAllPendingReviews
//       .addCase(fetchAllPendingReviews.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchAllPendingReviews.fulfilled, (state, action) => {
//         state.loading = false;
//         state.items = action.payload || [];
//       })
//       .addCase(fetchAllPendingReviews.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Failed to fetch pending reviews';
//       })
//       // submitReviewDecision
//       .addCase(submitReviewDecision.fulfilled, (state, action) => {
//         const id = action.payload?.id;
//         state.items = state.items.filter((r) => r.id !== id);
//       })
//       // escalateReview
//       .addCase(escalateReview.fulfilled, (state, action) => {
//         const updated = action.payload?.data;
//         const id = action.payload?.id;
//         const idx = state.items.findIndex((r) => r.id === id);
//         if (idx !== -1) {
//           state.items[idx] = updated || { ...state.items[idx], reviewerUsername: 'director' };
//         }
//       });
//   }
// });

// export const {
//   clearReviewError,
//   setSelectedReview,
//   setReviewFilter
// } = reviewSlice.actions;

// export default reviewSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import reviewService from '../../services/reviewService';

export const fetchPendingReviews = createAsyncThunk(
  'reviews/fetchPending',
  async (_, { rejectWithValue }) => {
    try {
      const data = await reviewService.getPending();
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch pending reviews');
    }
  }
);

export const fetchAllPendingReviews = createAsyncThunk(
  'reviews/fetchAllPending',
  async (_, { rejectWithValue }) => {
    try {
      const data = await reviewService.getAllPending();
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch all pending reviews');
    }
  }
);

export const submitReviewDecision = createAsyncThunk(
  'reviews/decide',
  async ({ id, dto }, { rejectWithValue }) => {
    try {
      const data = await reviewService.decide(id, dto);
      return { id, data };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to submit review decision');
    }
  }
);

export const escalateReview = createAsyncThunk(
  'reviews/escalate',
  async (id, { rejectWithValue }) => {
    try {
      const data = await reviewService.escalate(id);
      return { id, data };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to escalate review');
    }
  }
);

const initialState = {
  items: [],
  selectedItem: null,
  filterByStatus: '',
  loading: false,
  error: null
};

const reviewSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {
    clearReviewError: (state) => {
      state.error = null;
    },
    setSelectedReview: (state, action) => {
      state.selectedItem = action.payload;
    },
    setReviewFilter: (state, action) => {
      state.filterByStatus = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // fetchPendingReviews
      .addCase(fetchPendingReviews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPendingReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload || [];
      })
      .addCase(fetchPendingReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch pending reviews';
      })
      // fetchAllPendingReviews
      .addCase(fetchAllPendingReviews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllPendingReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload || [];
      })
      .addCase(fetchAllPendingReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch pending reviews';
      })
      // submitReviewDecision
      .addCase(submitReviewDecision.fulfilled, (state, action) => {
        const id = action.payload?.id;
        state.items = state.items.filter((r) => r.id !== id);
      })
      // escalateReview
      .addCase(escalateReview.fulfilled, (state, action) => {
        const updated = action.payload?.data;
        const id = action.payload?.id;
        const idx = state.items.findIndex((r) => r.id === id);
        if (idx !== -1) {
          state.items[idx] = updated || { ...state.items[idx], reviewerUsername: 'director' };
        }
      });
  }
});

export const {
  clearReviewError,
  setSelectedReview,
  setReviewFilter
} = reviewSlice.actions;

export default reviewSlice.reducer;