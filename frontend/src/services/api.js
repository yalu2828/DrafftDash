import axios from 'axios';

const baseURL = 'http://localhost:8080';

// Configure defaults on the global axios
axios.defaults.baseURL = baseURL;

const api = axios.create ? axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
}) : axios;

if (api && api.interceptors) {
  if (api.interceptors.request) {
    api.interceptors.request.use((config) => {
      const token = localStorage.getItem('draftdash_token') || localStorage.getItem('auth_token');
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }

  if (api.interceptors.response) {
    api.interceptors.response.use(
      (res) => res,
      (err) => {
        if (err?.response?.status === 401) {
          localStorage.removeItem('draftdash_token');
          localStorage.removeItem('draftdash_username');
          localStorage.removeItem('draftdash_role');
          localStorage.removeItem('draftdash_userid');
        }
        return Promise.reject(err);
      }
    );
  }
}

export default api;