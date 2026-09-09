import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token =
    localStorage.getItem("draftdash_token") ||
    localStorage.getItem("auth_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("draftdash_token");
      localStorage.removeItem("auth_token");
      localStorage.removeItem("draftdash_username");
      localStorage.removeItem("draftdash_role");
      localStorage.removeItem("draftdash_userId");

      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;