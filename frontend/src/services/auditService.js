import axios from './api';

const auditService = {
  getDocumentTrail: async (docId) => {
    const res = await axios.get(`/api/audit/document/${docId}`);
    return res.data;
  },
  getRecentActivity: async () => {
    const res = await axios.get('/api/audit/recent');
    return res.data;
  }
};

export default auditService;
