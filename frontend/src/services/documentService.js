import axios from './api';

const documentService = {
  getAll: async (workspaceId) => {
    const config = workspaceId ? { params: { workspaceId } } : {};
    const res = await axios.get('/api/documents', config);
    return res.data;
  },
  getById: async (id) => {
    const res = await axios.get(`/api/documents/${id}`);
    return res.data;
  },
  create: async (dto) => {
    const res = await axios.post('/api/documents', dto);
    return res.data;
  },
  update: async (id, dto) => {
    const res = await axios.put(`/api/documents/${id}`, dto);
    return res.data;
  },
  submit: async (id) => {
    const res = await axios.post(`/api/documents/${id}/submit`);
    return res.data;
  },
  retract: async (id) => {
    const res = await axios.post(`/api/documents/${id}/retract`);
    return res.data;
  },
  archive: async (id) => {
    const res = await axios.post(`/api/documents/${id}/archive`);
    return res.data;
  }
};

export default documentService;
