// package com.example.demo.dto;

// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.NoArgsConstructor;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// public class WorkspaceSummaryDto {

//     private Long workspaceId;
//     private String name;
//     private Long memberCount;
//     private Long totalDocuments;
//     private Long draftCount;
//     private Long inReviewCount;
//     private Long approvedCount;
//     private Long rejectedCount;
//     private Long archivedCount;
    
    
// }

package com.example.demo.dto;

public class WorkspaceSummaryDto {
    private Long workspaceId;
    private String name;
    private long memberCount;
    private long totalDocuments;
    private long draftCount;
    private long inReviewCount;
    private long approvedCount;
    private long rejectedCount;
    private long archivedCount;

    public WorkspaceSummaryDto() {}

    public WorkspaceSummaryDto(Long workspaceId, String name, long memberCount, long totalDocuments, long draftCount, long inReviewCount, long approvedCount, long rejectedCount, long archivedCount) {
        this.workspaceId = workspaceId;
        this.name = name;
        this.memberCount = memberCount;
        this.totalDocuments = totalDocuments;
        this.draftCount = draftCount;
        this.inReviewCount = inReviewCount;
        this.approvedCount = approvedCount;
        this.rejectedCount = rejectedCount;
        this.archivedCount = archivedCount;
    }

    public Long getWorkspaceId() { return workspaceId; }
    public void setWorkspaceId(Long workspaceId) { this.workspaceId = workspaceId; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public long getMemberCount() { return memberCount; }
    public void setMemberCount(long memberCount) { this.memberCount = memberCount; }
    public long getTotalDocuments() { return totalDocuments; }
    public void setTotalDocuments(long totalDocuments) { this.totalDocuments = totalDocuments; }
    public long getDraftCount() { return draftCount; }
    public void setDraftCount(long draftCount) { this.draftCount = draftCount; }
    public long getInReviewCount() { return inReviewCount; }
    public void setInReviewCount(long inReviewCount) { this.inReviewCount = inReviewCount; }
    public long getApprovedCount() { return approvedCount; }
    public void setApprovedCount(long approvedCount) { this.approvedCount = approvedCount; }
    public long getRejectedCount() { return rejectedCount; }
    public void setRejectedCount(long rejectedCount) { this.rejectedCount = rejectedCount; }
    public long getArchivedCount() { return archivedCount; }
    public void setArchivedCount(long archivedCount) { this.archivedCount = archivedCount; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long workspaceId;
        private String name;
        private long memberCount;
        private long totalDocuments;
        private long draftCount;
        private long inReviewCount;
        private long approvedCount;
        private long rejectedCount;
        private long archivedCount;

        public Builder workspaceId(Long workspaceId) { this.workspaceId = workspaceId; return this; }
        public Builder name(String name) { this.name = name; return this; }
        public Builder memberCount(long memberCount) { this.memberCount = memberCount; return this; }
        public Builder totalDocuments(long totalDocuments) { this.totalDocuments = totalDocuments; return this; }
        public Builder draftCount(long draftCount) { this.draftCount = draftCount; return this; }
        public Builder inReviewCount(long inReviewCount) { this.inReviewCount = inReviewCount; return this; }
        public Builder approvedCount(long approvedCount) { this.approvedCount = approvedCount; return this; }
        public Builder rejectedCount(long rejectedCount) { this.rejectedCount = rejectedCount; return this; }
        public Builder archivedCount(long archivedCount) { this.archivedCount = archivedCount; return this; }

        public WorkspaceSummaryDto build() {
            return new WorkspaceSummaryDto(workspaceId, name, memberCount, totalDocuments, draftCount, inReviewCount, approvedCount, rejectedCount, archivedCount);
        }
    }
}