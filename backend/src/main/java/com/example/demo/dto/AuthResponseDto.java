// package com.example.demo.dto;

// import com.example.demo.entity.UserRole;

// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.Getter;
// import lombok.NoArgsConstructor;
// import lombok.Setter;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// // @Getter
// // @Setter
// public class AuthResponseDto {
//     private String token;
//     private String username;
//     private UserRole role;
//     private Long userId;

    
// }
package com.example.demo.dto;

import com.example.demo.entity.UserRole;

public class AuthResponseDto {
    private String token;
    private String auth_token;
    private String username;
    private String role;
    private Long userId;

    public AuthResponseDto() {}

    public AuthResponseDto(String token, String auth_token, String username, String role, Long userId) {
        this.token = token;
        this.auth_token = auth_token;
        this.username = username;
        this.role = role;
        this.userId = userId;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; this.auth_token = token; }
    public String getAuth_token() { return auth_token; }
    public void setAuth_token(String auth_token) { this.auth_token = auth_token; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private String token;
        private String auth_token;
        private String username;
        private String role;
        private Long userId;

        public Builder token(String token) { this.token = token; this.auth_token = token; return this; }
        public Builder auth_token(String auth_token) { this.auth_token = auth_token; return this; }
        public Builder username(String username) { this.username = username; return this; }
        public Builder role(String role) { this.role = role; return this; }
        public Builder userId(Long userId) { this.userId = userId; return this; }
        public AuthResponseDto build() {
            return new AuthResponseDto(token, auth_token != null ? auth_token : token, username, role, userId);
        }
    }
}