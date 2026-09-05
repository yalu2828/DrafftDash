import api from "./api";


const versionService = {
  
  async saveVersion(dto) {
    const response = await api.post("/api/versions", dto);
    return response.data;
  },

 
  async getDocumentVersions(documentId) {
    const response = await api.get(`/api/versions/document/${documentId}`);
    return response.data;
  },

  
  async getVersionById(versionId) {
    const response = await api.get(`/api/versions/${versionId}`);
    return response.data;
  },

  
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

 
  async restoreVersion(versionId) {
    const response = await api.post(`/api/versions/${versionId}/restore`);
    return response.data;
  },
};

export default versionService;