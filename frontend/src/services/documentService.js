import api from "./api";

const documentService = {
  
  async getAll(workspaceId = null) {
    const config = workspaceId
      ? { params: { workspaceId } }
      : {};

    const response = await api.get("/api/documents", config);
    return response.data;
  },

 
  async getById(id) {
    const response = await api.get(`/api/documents/${id}`);
    return response.data;
  },

  async create(dto) {
    const response = await api.post("/api/documents", dto);
    return response.data;
  },

  async update(id, dto) {
    const response = await api.put(`/api/documents/${id}`, dto);
    return response.data;
  },

  async submit(id) {
    const response = await api.post(`/api/documents/${id}/submit`);
    return response.data;
  },

  async retract(id) {
    const response = await api.post(`/api/documents/${id}/retract`);
    return response.data;
  },

  async archive(id) {
    const response = await api.post(`/api/documents/${id}/archive`);
    return response.data;
  },

  async remove(id) {
    const response = await api.delete(`/api/documents/${id}`);
    return response.data;
  },
};

export default documentService;