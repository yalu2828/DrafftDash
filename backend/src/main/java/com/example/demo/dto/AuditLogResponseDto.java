package com.example.demo.dto;

import java.time.LocalDateTime;

import com.example.demo.entity.AuditActionType;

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
public class AuditLogResponseDto {
    private Long id;
    private String actorUsername;
    private AuditActionType actionType;
    private String targetEntity;
    private Long targetId;
    private String description;
    private LocalDateTime performedAt;
    
}
