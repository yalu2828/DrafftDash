package com.example.demo.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VersionRequestDto {
    @NotNull
    private Long documentId;
    @NotNull
    private String contentDelta;
    private String commitMessage;
    
}
