import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import reviewService from "../../services/reviewService";

export const fetchPendingReviews = createAsyncThunk(
  "reviews/fetchPendingReviews",
  async (_, { rejectWithValue }) => {
    try {
      return await reviewService.getPendingReviews();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch pending reviews"
      );
    }
  }
);

export const fetchAllPendingReviews = createAsyncThunk(
  "reviews/fetchAllPendingReviews",
  async (_, { rejectWithValue }) => {
    try {
      return await reviewService.getAllPendingReviews();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch all pending reviews"
      );
    }
  }
);

export const fetchReviewById = createAsyncThunk(
  "reviews/fetchReviewById",
  async (reviewId, { rejectWithValue }) => {
    try {
      return await reviewService.getReviewById(reviewId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Review not found"
      );
    }
  }
);

export const submitReviewDecision = createAsyncThunk(
  "reviews/submitReviewDecision",
  async ({ reviewId, decision }, { rejectWithValue }) => {
    try {
      return await reviewService.submitReviewDecision(reviewId, decision);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Review decision failed"
      );
    }
  }
);

export const escalateReview = createAsyncThunk(
  "reviews/escalateReview",
  async ({ reviewId, escalation }, { rejectWithValue }) => {
    try {
      return await reviewService.escalateReview(reviewId, escalation);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Review escalation failed"
      );
    }
  }
);

export const fetchReviewHistory = createAsyncThunk(
  "reviews/fetchReviewHistory",
  async (documentId, { rejectWithValue }) => {
    try {
      return await reviewService.getReviewHistory(documentId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch review history"
      );
    }
  }
);

const initialState = {
  pendingReviews: [],
  reviewHistory: [],
  selectedReview: null,
  loading: false,
  success: false,
  error: null
};

const reviewSlice = createSlice({
  name: "reviews",
  initialState,

  reducers: {
    clearReviewError: (state) => {
      state.error = null;
    },

    clearReviewSuccess: (state) => {
      state.success = false;
    },

    clearSelectedReview: (state) => {
      state.selectedReview = null;
    }
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchPendingReviews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchPendingReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.pendingReviews = action.payload;
      })

      .addCase(fetchPendingReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchAllPendingReviews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchAllPendingReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.pendingReviews = action.payload;
      })

      .addCase(fetchAllPendingReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchReviewById.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchReviewById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedReview = action.payload;
      })

      .addCase(fetchReviewById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(submitReviewDecision.pending, (state) => {
        state.loading = true;
        state.success = false;
      })

      .addCase(submitReviewDecision.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.pendingReviews = state.pendingReviews.filter(
          (review) => review.id !== action.payload.id
        );

        state.selectedReview = action.payload;
      })

      .addCase(submitReviewDecision.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(escalateReview.pending, (state) => {
        state.loading = true;
      })

      .addCase(escalateReview.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.pendingReviews = state.pendingReviews.map((review) =>
          review.id === action.payload.id ? action.payload : review
        );
      })

      .addCase(escalateReview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchReviewHistory.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchReviewHistory.fulfilled, (state, action) => {
        state.loading = false;
        state.reviewHistory = action.payload;
      })

      .addCase(fetchReviewHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const {
  clearReviewError,
  clearReviewSuccess,
  clearSelectedReview
} = reviewSlice.actions;

export default reviewSlice.reducer;