import api from './api';

const versionService = {
  save: (dto) => api.post('/api/versions', dto).then(res => res.data),
  getHistory: (docId) => api.get(`/api/versions/document/${docId}`).then(res => res.data),
  getById: (id) => api.get(`/api/versions/${id}`).then(res => res.data),
  compare: (docId, v1, v2) =>
    api.get('/api/versions/compare', { params: { docId, v1, v2 } }).then(res => res.data),
};

export default versionService;