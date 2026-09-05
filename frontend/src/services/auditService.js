import api from "./api";

const auditService = {
  async getDocumentAuditTrail(documentId) {
    const response = await api.get(`/api/audit/document/${documentId}`);
    return response.data;
  },

  async getRecentActivity() {
    const response = await api.get("/api/audit/recent");
    return response.data;
  },

  async getActivityByWorkspace(workspaceId) {
    const response = await api.get(`/api/audit/workspace/${workspaceId}`);
    return response.data;
  },

  async getActivityByUser(userId) {
    const response = await api.get(`/api/audit/user/${userId}`);
    return response.data;
  }
};

export default auditService;