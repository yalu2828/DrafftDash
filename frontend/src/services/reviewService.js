import axios from './api';

const reviewService = {
  // Reviewer's pending reviews
  getPending: async (username) => {
    const res = await axios.get('/api/reviews/pending', {
      params: { username }
    });
    return res.data;
  },

  // Director's pending reviews
  getAllPending: async () => {
    const res = await axios.get('/api/reviews/all-pending');
    return res.data;
  },

  getById: async (id) => {
    const res = await axios.get(`/api/reviews/${id}`);
    return res.data;
  },

  decide: async (id, dto) => {
    const res = await axios.post(`/api/reviews/${id}/decision`, dto);
    return res.data;
  },

  escalate: async (id) => {
    const res = await axios.post(`/api/reviews/${id}/escalate`);
    return res.data;
  }
};

export default reviewService;