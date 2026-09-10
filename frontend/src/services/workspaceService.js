import api from './api';

const workspaceService = {
  getAll: () => api.get('/api/workspaces').then(res => res.data),
  getById: (id) => api.get(`/api/workspaces/${id}`).then(res => res.data),
  getSummary: (id) => api.get(`/api/workspaces/${id}/summary`).then(res => res.data),
  create: (dto) => api.post('/api/workspaces', dto).then(res => res.data),
  inviteMember: (workspaceId, dto) => api.post(`/api/workspaces/${workspaceId}/members`, dto).then(res => res.data),
  archive: (id) => api.delete(`/api/workspaces/${id}/archive`).then(res => res.data),
};

export default workspaceService;