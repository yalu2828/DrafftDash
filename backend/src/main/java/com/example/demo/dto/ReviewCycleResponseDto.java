package com.example.demo.dto;

import java.time.LocalDateTime;

import com.example.demo.entity.ReviewDecision;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReviewCycleResponseDto {
    private Long id;
    private Long documentId;
    private String documentTitle;
    private Long versionId;
    private int versionNumber;
    private String reviewerUsername;
    private ReviewDecision decision;
    private String feedbackNotes;
    private LocalDateTime openedAt;
    private LocalDateTime closedAt;
    
}
