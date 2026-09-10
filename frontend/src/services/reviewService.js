// // import axios from './api';

// // const reviewService = {
// //   getPending: async () => {
// //     const res = await axios.get('/api/reviews/pending');
// //     return res.data;
// //   },
// //   getAllPending: async () => {
// //     const res = await axios.get('/api/reviews/all-pending');
// //     return res.data;
// //   },
// //   getById: async (id) => {
// //     const res = await axios.get(`/api/reviews/${id}`);
// //     return res.data;
// //   },
// //   decide: async (id, dto) => {
// //     const res = await axios.post(`/api/reviews/${id}/decision`, dto);
// //     return res.data;
// //   },
// //   escalate: async (id) => {
// //     const res = await axios.post(`/api/reviews/${id}/escalate`);
// //     return res.data;
// //   }
// // };

// // export default reviewService;

// import api from "./api";

// const API = "/reviews";

// export default {
//   getPendingReviews: () =>
//     api.get(`${API}/pending`).then((r) => r.data),

//   getReviewById: (id) =>
//     api.get(`${API}/${id}`).then((r) => r.data),

//   finalizeReview: (id, dto) =>
//     api.post(`${API}/${id}/decision`, dto).then((r) => r.data),

//   escalateReview: (id) =>
//     api.post(`${API}/${id}/escalate`).then((r) => r.data),
// };

import axios from './api';

const reviewService = {
  getPending: async () => {
    const res = await axios.get('/api/reviews/pending');
    return res.data;
  },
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