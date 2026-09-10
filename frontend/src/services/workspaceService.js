// // import axios from './api';

// // const workspaceService = {
// //   getAll: async () => {
// //     const res = await axios.get('/api/workspaces');
// //     return res.data;
// //   },
// //   getById: async (id) => {
// //     const res = await axios.get(`/api/workspaces/${id}`);
// //     return res.data;
// //   },
// //   getSummary: async (id) => {
// //     const res = await axios.get(`/api/workspaces/${id}/summary`);
// //     return res.data;
// //   },
// //   create: async (dto) => {
// //     const res = await axios.post('/api/workspaces', dto);
// //     return res.data;
// //   },
// //   inviteMember: async (workspaceId, dto) => {
// //     const res = await axios.post(`/api/workspaces/${workspaceId}/members`, dto);
// //     return res.data;
// //   },
// //   archive: async (id) => {
// //     const res = await axios.delete(`/api/workspaces/${id}/archive`);
// //     return res.data;
// //   }
// // };

// // export default workspaceService;

// import api from "./api";

// const API = "/workspaces";

// export default {
//   getAll: () =>
//     api.get(API).then((r) => r.data),

//   getById: (id) =>
//     api.get(`${API}/${id}`).then((r) => r.data),

//   getSummary: (id) =>
//     api.get(`${API}/${id}/summary`).then((r) => r.data),

//   create: (dto) =>
//     api.post(API, dto).then((r) => r.data),

//   inviteMember: (id, dto) =>
//     api.post(`${API}/${id}/members`, dto).then((r) => r.data),

//   archive: (id) =>
//     api.delete(`${API}/${id}/archive`).then((r) => r.data),
// };

import axios from './api';

const workspaceService = {
  getAll: async () => {
    const res = await axios.get('/api/workspaces');
    return res.data;
  },
  getById: async (id) => {
    const res = await axios.get(`/api/workspaces/${id}`);
    return res.data;
  },
  getSummary: async (id) => {
    const res = await axios.get(`/api/workspaces/${id}/summary`);
    return res.data;
  },
  create: async (dto) => {
    const res = await axios.post('/api/workspaces', dto);
    return res.data;
  },
  inviteMember: async (workspaceId, dto) => {
    const res = await axios.post(`/api/workspaces/${workspaceId}/members`, dto);
    return res.data;
  },
  archive: async (id) => {
    const res = await axios.delete(`/api/workspaces/${id}/archive`);
    return res.data;
  }
};

export default workspaceService;