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
public class VersionRequestDto {
    @NotNull
    private Long documentId;
    @NotNull
    private String contentDelta;
    private String commitMessage;
    
}
    