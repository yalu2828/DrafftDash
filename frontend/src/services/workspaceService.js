import api from "./api";

const workspaceService = {
  getAll(username) {
    return api.get("/api/workspaces", {
      params: { username }
    });
  },

  getById(id) {
    return api.get(`/api/workspaces/${id}`);
  },

  getSummary(id) {
    return api.get(`/api/workspaces/${id}/summary`);
  },

  create(dto) {
    return api.post("/api/workspaces", dto);
  },

  inviteMember(workspaceId, dto) {
    return api.post(`/api/workspaces/${workspaceId}/members`, dto);
  },

  archive(id) {
    return api.delete(`/api/workspaces/${id}/archive`);
  }
};

export default workspaceService;