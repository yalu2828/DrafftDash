// // import api from "./api";

// // const API_URL = "/documents";

// // const documentService = {
// //   getAll: async (workspaceId) => {
// //     const response = await api.get(API_URL, {
// //       params: workspaceId ? { workspaceId } : {},
// //     });
// //     return response.data;
// //   },

// //   getById: async (id) => {
// //     const response = await api.get(`${API_URL}/${id}`);
// //     return response.data;
// //   },

// //   create: async (dto) => {
// //     const response = await api.post(API_URL, dto);
// //     return response.data;
// //   },

// //   update: async (id, dto) => {
// //     const response = await api.put(`${API_URL}/${id}`, dto);
// //     return response.data;
// //   },

// //   submit: async (id) => {
// //     const response = await api.post(`${API_URL}/${id}/submit`);
// //     return response.data;
// //   },

// //   retract: async (id) => {
// //     const response = await api.post(`${API_URL}/${id}/retract`);
// //     return response.data;
// //   },

// //   archive: async (id) => {
// //     const response = await api.post(`${API_URL}/${id}/archive`);
// //     return response.data;
// //   },
// // };

// // export default documentService;

// import api from "./api";

// const API = "/documents";

// export default {
//   getAll: (workspaceId) =>
//     api.get(API, { params: workspaceId ? { workspaceId } : {} }).then((r) => r.data),

//   getById: (id) =>
//     api.get(`${API}/${id}`).then((r) => r.data),

//   create: (dto) =>
//     api.post(API, dto).then((r) => r.data),

//   update: (id, dto) =>
//     api.put(`${API}/${id}`, dto).then((r) => r.data),

//   submit: (id) =>
//     api.post(`${API}/${id}/submit`).then((r) => r.data),

//   retract: (id) =>
//     api.post(`${API}/${id}/retract`).then((r) => r.data),

//   archive: (id) =>
//     api.post(`${API}/${id}/archive`).then((r) => r.data),
// };

import axios from './api';

const documentService = {
  getAll: async (workspaceId) => {
    const config = workspaceId ? { params: { workspaceId } } : {};
    const res = await axios.get('/api/documents', config);
    return res.data;
  },
  getById: async (id) => {
    const res = await axios.get(`/api/documents/${id}`);
    return res.data;
  },
  create: async (dto) => {
    const res = await axios.post('/api/documents', dto);
    return res.data;
  },
  update: async (id, dto) => {
    const res = await axios.put(`/api/documents/${id}`, dto);
    return res.data;
  },
  submit: async (id) => {
    const res = await axios.post(`/api/documents/${id}/submit`);
    return res.data;
  },
  retract: async (id) => {
    const res = await axios.post(`/api/documents/${id}/retract`);
    return res.data;
  },
  archive: async (id) => {
    const res = await axios.post(`/api/documents/${id}/archive`);
    return res.data;
  }
};

export default documentService;