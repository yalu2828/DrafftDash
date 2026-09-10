// // import axios from './api';

// // const versionService = {
// //   save: async (dto) => {
// //     const res = await axios.post('/api/versions', dto);
// //     return res.data;
// //   },
// //   getHistory: async (docId) => {
// //     const res = await axios.get(`/api/versions/document/${docId}`);
// //     return res.data;
// //   },
// //   getById: async (id) => {
// //     const res = await axios.get(`/api/versions/${id}`);
// //     return res.data;
// //   },
// //   compare: async (docId, v1, v2) => {
// //     const res = await axios.get('/api/versions/compare', { params: { docId, v1, v2 } });
// //     return res.data;
// //   }
// // };

// // export default versionService;

// import api from "./api";

// const API = "/versions";

// export default {
//   getHistory: (documentId) =>
//     api.get(`${API}/document/${documentId}`).then((r) => r.data),

//   getVersion: (id) =>
//     api.get(`${API}/${id}`).then((r) => r.data),

//   saveDraftVersion: (dto) =>
//     api.post(API, dto).then((r) => r.data),

//   compareVersions: (documentId, versionA, versionB) =>
//     api.get(`${API}/compare`, {
//       params: { documentId, versionA, versionB },
//     }).then((r) => r.data),
// };

import axios from './api';

const versionService = {
  save: async (dto) => {
    const res = await axios.post('/api/versions', dto);
    return res.data;
  },
  getHistory: async (docId) => {
    const res = await axios.get(`/api/versions/document/${docId}`);
    return res.data;
  },
  getById: async (id) => {
    const res = await axios.get(`/api/versions/${id}`);
    return res.data;
  },
  compare: async (docId, v1, v2) => {
    const res = await axios.get('/api/versions/compare', { params: { docId, v1, v2 } });
    return res.data;
  }
};

export default versionService;