import axios from 'axios';

axios.defaults.baseURL = 'http://localhost:8080';

const rawApi = axios.create
  ? axios.create({
      baseURL: 'http://localhost:8080',
      headers: {
        'Content-Type': 'application/json',
      },
    })
  : null;

const api = rawApi || axios;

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
          window.location.href = '/login';
        }
        return Promise.reject(err);
      }
    );
  }
}

export default api;