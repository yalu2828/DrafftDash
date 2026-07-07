package com.example.demo.dto;

import java.time.LocalDateTime;

import com.example.demo.entity.WorkspaceStatus;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkspaceResponseDto {
    private Long id;
    private String name;
    private String description;
    private int capacityLimit;
    private WorkspaceStatus status;
    private String ownerUsername;
    private LocalDateTime createdAt;
    
}
