import axios from './api';

const workspaceService = {
  getAll: async () => {
    const res = await axios.get('/api/workspaces');
    return res.data;
  },
  getById: async (id) => {
    const res = await axios.get(`/api/workspaces/${id}`);
    return res.data;
  },
  getSummary: async (id) => {
    const res = await axios.get(`/api/workspaces/${id}/summary`);
    return res.data;
  },
  create: async (dto) => {
    const res = await axios.post('/api/workspaces', dto);
    return res.data;
  },
  inviteMember: async (workspaceId, dto) => {
    const res = await axios.post(`/api/workspaces/${workspaceId}/members`, dto);
    return res.data;
  },
  archive: async (id) => {
    const res = await axios.delete(`/api/workspaces/${id}/archive`);
    return res.data;
  }
};

export default workspaceService;
