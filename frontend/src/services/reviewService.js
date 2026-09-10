import api from './api';

const reviewService = {
  getPending: () => api.get('/api/reviews/pending').then(res => res.data),
  getAllPending: () => api.get('/api/reviews/all-pending').then(res => res.data),
  getById: (id) => api.get(`/api/reviews/${id}`).then(res => res.data),
  decide: (id, dto) => api.post(`/api/reviews/${id}/decision`, dto).then(res => res.data),
  escalate: (id) => api.post(`/api/reviews/${id}/escalate`).then(res => res.data),
};

export default reviewService;