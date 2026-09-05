// src/services/workspaceService.js

import api from "./api";

/**
 * Workspace Service
 * Handles all workspace-related backend API requests.
 */

const workspaceService = {
  /**
   * Get all workspaces available for logged-in user.
   * GET /api/workspaces
   */
  async getAll() {
    const response = await api.get("/api/workspaces");
    return response.data;
  },

  /**
   * Get workspace details.
   * GET /api/workspaces/{id}
   */
  async getById(id) {
    const response = await api.get(`/api/workspaces/${id}`);
    return response.data;
  },

  /**
   * Get workspace dashboard summary.
   * GET /api/workspaces/{id}/summary
   */
  async getSummary(id) {
    const response = await api.get(`/api/workspaces/${id}/summary`);
    return response.data;
  },

  /**
   * Create new workspace.
   * POST /api/workspaces
   */
  async create(dto) {
    const response = await api.post("/api/workspaces", dto);
    return response.data;
  },

  /**
   * Invite member into workspace.
   * POST /api/workspaces/{workspaceId}/members
   */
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