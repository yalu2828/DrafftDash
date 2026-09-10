// // // import axios from 'axios';

// // // axios.defaults.baseURL = 'http://localhost:8080';
// // // axios.defaults.headers.common['Content-Type'] = 'application/json';

// // // axios.interceptors.request.use((config) => {
// // //   const token = localStorage.getItem('auth_token') || localStorage.getItem('draftdash_token');
// // //   if (token) {
// // //     config.headers = config.headers || {};
// // //     config.headers.Authorization = `Bearer ${token}`;
// // //   }
// // //   return config;
// // // });

// // // axios.interceptors.response.use(
// // //   (response) => response,
// // //   (error) => {
// // //     if (error && error.response && error.response.status === 401) {
// // //       localStorage.removeItem('auth_token');
// // //       localStorage.removeItem('draftdash_token');
// // //       localStorage.removeItem('draftdash_username');
// // //       localStorage.removeItem('draftdash_role');
// // //       localStorage.removeItem('draftdash_userId');
// // //       if (typeof window !== 'undefined' && window.location) {
// // //         window.location.href = '/login';
// // //       }
// // //     }
// // //     return Promise.reject(error);
// // //   }
// // // );

// // // export default axios;
// // import axios from "axios";

// // const api = axios.create({
// //   baseURL: "http://localhost:8080/api",
// //   headers: {
// //     "Content-Type": "application/json",
// //   },
// // });

// // api.interceptors.request.use((config) => {
// //   const token =
// //     localStorage.getItem("draftdash_token") ||
// //     localStorage.getItem("auth_token");

// //   if (token) {
// //     config.headers.Authorization = `Bearer ${token}`;
// //   }

// //   return config;
// // });

// // export default api;
// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:8080/api",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Guard for Jest tests (axios mock has no interceptors)
// if (api && api.interceptors) {
//   api.interceptors.request.use((config) => {
//     const token =
//       localStorage.getItem("draftdash_token") ||
//       localStorage.getItem("auth_token");

//     if (token) {
//       config.headers = config.headers || {};
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     return config;
//   });

//   api.interceptors.response.use(
//     (response) => response,
//     (error) => {
//       if (error.response?.status === 401) {
//         localStorage.removeItem("draftdash_token");
//         localStorage.removeItem("auth_token");
//         localStorage.removeItem("draftdash_username");
//         localStorage.removeItem("draftdash_role");
//         localStorage.removeItem("draftdash_userId");

//         if (typeof window !== "undefined") {
//           window.location.href = "/login";
//         }
//       }

//       return Promise.reject(error);
//     }
//   );
// }

// export default api;

import axios from 'axios';

axios.defaults.baseURL = 'http://localhost:8080';
axios.defaults.headers.common['Content-Type'] = 'application/json';

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token') || localStorage.getItem('draftdash_token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error && error.response && error.response.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('draftdash_token');
      localStorage.removeItem('draftdash_username');
      localStorage.removeItem('draftdash_role');
      localStorage.removeItem('draftdash_userId');
      localStorage.removeItem('draftdash_userid');
      if (typeof window !== 'undefined' && window.location) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default axios;