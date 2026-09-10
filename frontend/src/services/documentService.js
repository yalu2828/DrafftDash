import api from './api';

const documentService = {
  getAll: (workspaceId) =>
    api.get('/api/documents', { params: workspaceId ? { workspaceId } : {} }).then(res => res.data),
  getById: (id) => api.get(`/api/documents/${id}`).then(res => res.data),
  create: (dto) => api.post('/api/documents', dto).then(res => res.data),
  update: (id, dto) => api.put(`/api/documents/${id}`, dto).then(res => res.data),
  submit: (id) => api.post(`/api/documents/${id}/submit`).then(res => res.data),
  retract: (id) => api.post(`/api/documents/${id}/retract`).then(res => res.data),
  archive: (id) => api.post(`/api/documents/${id}/archive`).then(res => res.data),
  delete: (id) => api.delete(`/api/documents/${id}`).then(res => res.data),
};

export default documentService;