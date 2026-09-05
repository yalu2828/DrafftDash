import api from "./api";

const authService = {
 
  async register(dto) {
    const response = await api.post("/api/auth/register", dto);
    return response.data;
  },

  
  async login(dto) {
    const response = await api.post("/api/auth/login", dto);

    const data = response.data;

    localStorage.setItem("draftdash_token", data.token);
    localStorage.setItem("draftdash_username", data.username);
    localStorage.setItem("draftdash_role", data.role);
    localStorage.setItem("draftdash_userId", data.userId);

    return data;
  },

 
  async getAllUsers() {
    const response = await api.get("/api/auth/users");
    return response.data;
  },

  logout() {
    localStorage.removeItem("draftdash_token");
    localStorage.removeItem("draftdash_username");
    localStorage.removeItem("draftdash_role");
    localStorage.removeItem("draftdash_userId");

    window.location.href = "/login";
  },

  getToken() {
    return localStorage.getItem("draftdash_token");
  },

  getRole() {
    return localStorage.getItem("draftdash_role");
  },

  getUsername() {
    return localStorage.getItem("draftdash_username");
  },

  getUserId() {
    return localStorage.getItem("draftdash_userId");
  },

  isAuthenticated() {
    return !!localStorage.getItem("draftdash_token");
  },
};

export default authService;