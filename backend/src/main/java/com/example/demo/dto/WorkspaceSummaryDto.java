package com.example.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkspaceSummaryDto {

    private Long workspaceId;
    private String name;
    private Long memberCount;
    private Long totalDocuments;
    private Long draftCount;
    private Long inReviewCount;
    private Long approvedCount;
    private Long rejectedCount;
    private Long archivedCount;
    
    
}
