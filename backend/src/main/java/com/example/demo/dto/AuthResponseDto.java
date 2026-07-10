package com.example.demo.dto;

import com.example.demo.entity.UserRole;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
// @Getter
// @Setter
public class AuthResponseDto {
    private String token;
    private String username;
    private UserRole role;
    private Long userId;

    
}
