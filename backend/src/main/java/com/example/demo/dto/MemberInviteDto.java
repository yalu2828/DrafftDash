package com.example.demo.dto;

import com.example.demo.entity.MemberRole;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MemberInviteDto {
    @NotNull
    private Long userId;
    @NotNull
    private MemberRole memberRole;
    
}
