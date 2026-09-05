import axios from "axios";


const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

/* -------------------------------------------------------------------------- */
/* Request Interceptor                                                        */
/* -------------------------------------------------------------------------- */

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("draftdash_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* -------------------------------------------------------------------------- */
/* Response Interceptor                                                       */
/* -------------------------------------------------------------------------- */

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      // Remove expired session
      localStorage.removeItem("draftdash_token");
      localStorage.removeItem("draftdash_username");
      localStorage.removeItem("draftdash_role");
      localStorage.removeItem("draftdash_userId");

      // Redirect to Login page
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;