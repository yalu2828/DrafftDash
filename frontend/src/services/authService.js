// import axios from './api';

// const authService = {
//   register: async (dto) => {
//     const res = await axios.post('/api/auth/register', dto);
//     return res.data;
//   },
//   login: async (dto) => {
//     const res = await axios.post('/api/auth/login', dto);
//     return res.data;
//   },
//   getAllUsers: async () => {
//     const res = await axios.get('/api/auth/users');
//     return res.data;
//   }
// };

// export default authService;

import axios from './api';

const authService = {
  register: async (dto) => {
    const res = await axios.post('/api/auth/register', dto);
    return res.data;
  },
  login: async (dto) => {
    const res = await axios.post('/api/auth/login', dto);
    return res.data;
  },
  getAllUsers: async () => {
    const res = await axios.get('/api/auth/users');
    return res.data;
  }
};

export default authService;