package com.example.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VersionResponseDto {

    private Long id;
    private Long documentId;
    private String documentTitle;
    private int versionNumber;
    private String contentDelta;
    private String commitMessage;
    
    
}
