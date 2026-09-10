// package com.example.demo.dto;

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
// public class AuthRequestDto {
//     private String username;
//     private String password; 
    
// }
package com.example.demo.dto;

import jakarta.validation.constraints.NotBlank;

public class AuthRequestDto {
    @NotBlank(message = "Username is required")
    private String username;

    @NotBlank(message = "Password is required")
    private String password;

    public AuthRequestDto() {}

    public AuthRequestDto(String username, String password) {
        this.username = username;
        this.password = password;
    }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}