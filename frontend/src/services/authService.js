import api from './api';

const authService = {
  register: (dto) => api.post('/api/auth/register', dto).then((res) => res.data),
  login: (dto) => api.post('/api/auth/login', dto).then((res) => res.data),
  getAllUsers: () => api.get('/api/auth/users').then((res) => res.data),
};

export default authService;