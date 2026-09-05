// src/services/authService.js

import api from "./api";

/**
 * Authentication Service
 * Handles all authentication-related API requests.
 */
const authService = {
  /**
   * Register a new user
   * POST /api/auth/register
   */
  async register(dto) {
    const response = await api.post("/api/auth/register", dto);
    return response.data;
  },

  /**
   * Login user
   * POST /api/auth/login
   */
  async login(dto) {
    const response = await api.post("/api/auth/login", dto);

    const data = response.data;

    // Save login session (SRS required keys)
    localStorage.setItem("draftdash_token", data.token);
    localStorage.setItem("draftdash_username", data.username);
    localStorage.setItem("draftdash_role", data.role);
    localStorage.setItem("draftdash_userId", data.userId);

    return data;
  },

  /**
   * Fetch all users
   * Used in Workspace Member Invitation dropdown.
   * GET /api/auth/users
   */
  async getAllUsers() {
    const response = await api.get("/api/auth/users");
    return response.data;
  },

  /**
   * Logout current user
   * Clears local session.
   */
  logout() {
    localStorage.removeItem("draftdash_token");
    localStorage.removeItem("draftdash_username");
    localStorage.removeItem("draftdash_role");
    localStorage.removeItem("draftdash_userId");

    window.location.href = "/login";
  },

  /**
   * Current session helpers
   */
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