import api from './api';

const auditService = {
  getDocumentTrail: (docId) => api.get(`/api/audit/document/${docId}`).then(res => res.data),
  getRecentActivity: () => api.get('/api/audit/recent').then(res => res.data),
};

export default auditService;