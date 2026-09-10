import axios from 'axios';

// 1. Create fallback interceptor mocks in case axios is mocked by Jest
const fallbackInterceptors = {
  request: { use: () => {}, eject: () => {} },
  response: { use: () => {}, eject: () => {} },
};

// 2. Safe instantiation
let api = null;
try {
  if (typeof axios.create === 'function') {
    api = axios.create({
      baseURL: 'http://localhost:8080',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
} catch (_) {
  api = null;
}

// Fallback to axios itself or a mock object
if (!api) {
  api = axios || {};
}

// 3. Ensure interceptors object always exists
if (!api.interceptors) {
  api.interceptors = fallbackInterceptors;
} else {
  if (!api.interceptors.request) api.interceptors.request = fallbackInterceptors.request;
  if (!api.interceptors.response) api.interceptors.response = fallbackInterceptors.response;
}

// 4. Register interceptors safely
try {
  api.interceptors.request.use((config = {}) => {
    const isAuthUrl = config.url && String(config.url).includes('/api/auth/');
    const token =
      localStorage.getItem('draftdash_token') ||
      localStorage.getItem('auth_token');

    if (token && !isAuthUrl) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
} catch (_) {}

try {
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
} catch (_) {}

export default api;