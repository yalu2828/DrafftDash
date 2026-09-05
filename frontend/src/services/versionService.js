// src/services/versionService.js

import api from "./api";

/**
 * Version Service
 * Handles document version management.
 */

const versionService = {
  /**
   * Save a new version.
   * POST /api/versions
   */
  async saveVersion(dto) {
    const response = await api.post("/api/versions", dto);
    return response.data;
  },

  /**
   * Get all versions for a document.
   * GET /api/versions/document/{documentId}
   */
  async getDocumentVersions(documentId) {
    const response = await api.get(`/api/versions/document/${documentId}`);
    return response.data;
  },

  /**
   * Get single version details.
   * GET /api/versions/{versionId}
   */
  async getVersionById(versionId) {
    const response = await api.get(`/api/versions/${versionId}`);
    return response.data;
  },

  /**
   * Compare two versions.
   * GET /api/versions/compare?documentId=&versionA=&versionB=
   */
  async compareVersions(documentId, versionA, versionB) {
    const response = await api.get("/api/versions/compare", {
      params: {
        documentId,
        versionA,
        versionB,
      },
    });

    return response.data;
  },

  /**
   * Restore previous version.
   * POST /api/versions/{versionId}/restore
   */
  async restoreVersion(versionId) {
    const response = await api.post(`/api/versions/${versionId}/restore`);
    return response.data;
  },
};

export default versionService;