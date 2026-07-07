package com.example.demo.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DocumentRequestDto {
    @NotNull(message = "Title is required")
    private String title;
    @NotNull(message = "Workspace ID is required")
    private Long workspaceId;
    
}
