// src/services/documentService.js

import api from "./api";

/**
 * Document Service
 * Handles all Document CRUD operations and workflow actions.
 */

const documentService = {
  /**
   * Get all documents.
   * Supports optional workspace filtering.
   * GET /api/documents
   */
  async getAll(workspaceId = null) {
    const config = workspaceId
      ? { params: { workspaceId } }
      : {};

    const response = await api.get("/api/documents", config);
    return response.data;
  },

  /**
   * Get document by ID.
   * GET /api/documents/{id}
   */
  async getById(id) {
    const response = await api.get(`/api/documents/${id}`);
    return response.data;
  },

  /**
   * Create document.
   * POST /api/documents
   */
  async create(dto) {
    const response = await api.post("/api/documents", dto);
    return response.data;
  },

  /**
   * Update document.
   * PUT /api/documents/{id}
   */
  async update(id, dto) {
    const response = await api.put(`/api/documents/${id}`, dto);
    return response.data;
  },

  /**
   * Submit document for review.
   * POST /api/documents/{id}/submit
   */
  async submit(id) {
    const response = await api.post(`/api/documents/${id}/submit`);
    return response.data;
  },

  /**
   * Retract submitted document.
   * POST /api/documents/{id}/retract
   */
  async retract(id) {
    const response = await api.post(`/api/documents/${id}/retract`);
    return response.data;
  },

  /**
   * Archive document.
   * POST /api/documents/{id}/archive
   */
  async archive(id) {
    const response = await api.post(`/api/documents/${id}/archive`);
    return response.data;
  },

  /**
   * Delete document permanently.
   * Used only if backend supports deletion.
   * DELETE /api/documents/{id}
   */
  async remove(id) {
    const response = await api.delete(`/api/documents/${id}`);
    return response.data;
  },
};

export default documentService;