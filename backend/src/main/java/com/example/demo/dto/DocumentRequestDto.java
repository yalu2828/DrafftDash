package com.example.demo.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DocumentRequestDto {
    @NotNull(message = "Title is required")
    private String title;
    @NotNull(message = "Workspace ID is required")
    @Not
    private Long workspaceId;
    
}
