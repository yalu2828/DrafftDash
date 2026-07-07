package com.example.demo.dto;

import java.time.LocalDateTime;

import com.example.demo.entity.ReviewDecision;
import com.example.demo.entity.VersionStatus;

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
    private VersionStatus versionStatus;
    private String authorUsername;
    private LocalDateTime createdAt;
    private ReviewDecision reviewDecision;
    private String reviewerUsername;
    
}
