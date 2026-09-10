import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import reviewService from '../../services/reviewService';

export const fetchPendingReviews = createAsyncThunk('reviews/fetchPending', async (_, { rejectWithValue }) => {
  try {
    return await reviewService.getPending();
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch pending reviews');
  }
});

export const fetchAllPendingReviews = createAsyncThunk('reviews/fetchAllPending', async (_, { rejectWithValue }) => {
  try {
    return await reviewService.getAllPendingReviews();
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch system pending reviews');
  }
});

export const submitReviewDecision = createAsyncThunk('reviews/decide', async ({ id, dto }, { rejectWithValue }) => {
  try {
    return await reviewService.decide(id, dto);
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to conclude review');
  }
});

export const escalateReview = createAsyncThunk('reviews/escalate', async (id, { rejectWithValue }) => {
  try {
    return await reviewService.escalate(id);
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to escalate review');
  }
});

const reviewSlice = createSlice({
  name: 'reviews',
  initialState: {
    items: [],
    selectedItem: null,
    filterByStatus: '',
    loading: false,
    error: null,
  },
  reducers: {
    clearReviewError(state) {
      state.error = null;
    },
    setSelectedReview(state, action) {
      state.selectedItem = action.payload;
    },
    setReviewFilter(state, action) {
      state.filterByStatus = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPendingReviews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPendingReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchAllPendingReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(submitReviewDecision.fulfilled, (state, action) => {
        state.items = state.items.filter(r => r.id !== action.payload.id);
      })
      .addCase(escalateReview.fulfilled, (state, action) => {
        const idx = state.items.findIndex(r => r.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      });
  },
});

export const { clearReviewError, setSelectedReview, setReviewFilter } = reviewSlice.actions;
export default reviewSlice.reducer;