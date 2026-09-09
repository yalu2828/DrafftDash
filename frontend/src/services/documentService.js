import api from "./api";

const API_URL = "/documents";

const documentService = {
  getAll: async (workspaceId) => {
    const response = await api.get(API_URL, {
      params: workspaceId ? { workspaceId } : {},
    });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`${API_URL}/${id}`);
    return response.data;
  },

  create: async (dto) => {
    const response = await api.post(API_URL, dto);
    return response.data;
  },

  update: async (id, dto) => {
    const response = await api.put(`${API_URL}/${id}`, dto);
    return response.data;
  },

  submit: async (id) => {
    const response = await api.post(`${API_URL}/${id}/submit`);
    return response.data;
  },

  retract: async (id) => {
    const response = await api.post(`${API_URL}/${id}/retract`);
    return response.data;
  },

  archive: async (id) => {
    const response = await api.post(`${API_URL}/${id}/archive`);
    return response.data;
  },
};

export default documentService;