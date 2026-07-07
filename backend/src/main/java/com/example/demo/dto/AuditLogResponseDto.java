package com.example.demo.dto;

import com.example.demo.entity.AuditActionType;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuditLogResponseDto {
    private Long id;
    private String actorUsername;
    private AuditActionType actionType;
    private String 
    
}
