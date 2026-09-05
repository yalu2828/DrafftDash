import api from "./api";

const reviewService = {
  
  async getPendingReviews() {
    const response = await api.get("/api/reviews/pending");
    return response.data;
  },

  async getAllPendingReviews() {
    const response = await api.get("/api/reviews/all-pending");
    return response.data;
  },

 
  async getReviewById(reviewId) {
    const response = await api.get(`/api/reviews/${reviewId}`);
    return response.data;
  },

  async submitReviewDecision(reviewId, decisionDTO) {
    const response = await api.post(
      `/api/reviews/${reviewId}/decision`,
      decisionDTO
    );

    return response.data;
  },

  async escalateReview(reviewId, escalationDTO) {
    const response = await api.post(
      `/api/reviews/${reviewId}/escalate`,
      escalationDTO
    );

    return response.data;
  },

  async getReviewHistory(documentId) {
    const response = await api.get(
      `/api/reviews/document/${documentId}`
    );

    return response.data;
  },
};

export default reviewService;