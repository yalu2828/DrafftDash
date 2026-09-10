package com.example.demo.dto;

import jakarta.validation.constraints.NotBlank;

public class AuthRequestDto {

    @NotBlank(message = "Username is required")
    private String username;

    @NotBlank(message = "Password is required")
    private String password;

    public AuthRequestDto() {
    }

    public AuthRequestDto(String username, String password) {
        this.username = username;
        this.password = password;
    }

    // Getters and Setters
    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    // ===== Builder (required for existing backend code) =====
    public static AuthRequestDtoBuilder builder() {
        return new AuthRequestDtoBuilder();
    }

    public static class AuthRequestDtoBuilder {

        private String username;
        private String password;

        public AuthRequestDtoBuilder username(String username) {
            this.username = username;
            return this;
        }

        public AuthRequestDtoBuilder password(String password) {
            this.password = password;
            return this;
        }

        public AuthRequestDto build() {
            return new AuthRequestDto(username, password);
        }
    }
}