import axios from './api';

const versionService = {
  save: async (dto) => {
    const res = await axios.post('/api/versions', dto);
    return res.data;
  },
  getHistory: async (docId) => {
    const res = await axios.get(`/api/versions/document/${docId}`);
    return res.data;
  },
  getById: async (id) => {
    const res = await axios.get(`/api/versions/${id}`);
    return res.data;
  },
  compare: async (docId, v1, v2) => {
    const res = await axios.get('/api/versions/compare', { params: { docId, v1, v2 } });
    return res.data;
  }
};

export default versionService;
