// import axios from './api';
import reviewService from '../../services/reviewService';
import axios from '../../services/api'; // only keep this for version preview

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
