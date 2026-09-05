import api from "./api";


const workspaceService = {
  
  async getAll() {
    const response = await api.get("/api/workspaces");
    return response.data;
  },

  async getById(id) {
    const response = await api.get(`/api/workspaces/${id}`);
    return response.data;
  },

  
  async getSummary(id) {
    const response = await api.get(`/api/workspaces/${id}/summary`);
    return response.data;
  },

 
  async create(dto) {
    const response = await api.post("/api/workspaces", dto);
    return response.data;
  },

  
  async inviteMember(workspaceId, dto) {
    const response = await api.post(
      `/api/workspaces/${workspaceId}/members`,
      dto
    );

    return response.data;
  },

  /**
   * Archive workspace.
   * DELETE /api/workspaces/{id}/archive
   */
  async archive(id) {
    const response = await api.delete(`/api/workspaces/${id}/archive`);
    return response.data;
  },
};

export default workspaceService;