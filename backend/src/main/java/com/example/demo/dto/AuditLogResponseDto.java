package com.example.demo.dto;

import java.time.LocalDateTime;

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
    private String targetEntity;
    private Long targetId;
    private String description;
    private LocalDateTime performedAt;
    
}
