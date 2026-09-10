// // import axios from './api';

// // const auditService = {
// //   getDocumentTrail: async (docId) => {
// //     const res = await axios.get(`/api/audit/document/${docId}`);
// //     return res.data;
// //   },
// //   getRecentActivity: async () => {
// //     const res = await axios.get('/api/audit/recent');
// //     return res.data;
// //   }
// // };

// // export default auditService;

// import api from "./api";

// const API = "/audit";

// export default {
//   getRecentActivity: () =>
//     api.get(`${API}/recent`).then((r) => r.data),

//   getDocumentAuditTrail: (id) =>
//     api.get(`${API}/document/${id}`).then((r) => r.data),
// };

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