// package com.example.demo.dto;

// import java.time.LocalDateTime;

// import com.example.demo.entity.ReviewDecision;
// import com.example.demo.entity.VersionStatus;

// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.NoArgsConstructor;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// public class VersionResponseDto {

//     private Long id;
//     private Long documentId;
//     private String documentTitle;
//     private int versionNumber;
//     private String contentDelta;
//     private String commitMessage;
//     private VersionStatus versionStatus;
//     private String authorUsername;
//     private LocalDateTime createdAt;
//     private ReviewDecision reviewDecision;
//     private String reviewerUsername;
    
// }
package com.example.demo.dto;

import com.example.demo.entity.ReviewDecision;
import com.example.demo.entity.VersionStatus;
import com.example.demo.entity.WorkspaceStatus;

import java.time.LocalDateTime;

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

    public VersionResponseDto() {}

    public VersionResponseDto(Long id, Long documentId, String documentTitle, int versionNumber, String contentDelta, String commitMessage, VersionStatus versionStatus, String authorUsername, LocalDateTime createdAt, ReviewDecision reviewDecision, String reviewerUsername) {
        this.id = id;
        this.documentId = documentId;
        this.documentTitle = documentTitle;
        this.versionNumber = versionNumber;
        this.contentDelta = contentDelta;
        this.commitMessage = commitMessage;
        this.versionStatus = versionStatus;
        this.authorUsername = authorUsername;
        this.createdAt = createdAt;
        this.reviewDecision = reviewDecision;
        this.reviewerUsername = reviewerUsername;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getDocumentId() { return documentId; }
    public void setDocumentId(Long documentId) { this.documentId = documentId; }

    public String getDocumentTitle() { return documentTitle; }
    public void setDocumentTitle(String documentTitle) { this.documentTitle = documentTitle; }

    public int getVersionNumber() { return versionNumber; }
    public void setVersionNumber(int versionNumber) { this.versionNumber = versionNumber; }

    public String getContentDelta() { return contentDelta; }
    public void setContentDelta(String contentDelta) { this.contentDelta = contentDelta; }

    public String getContent() { return contentDelta; }
    public void setContent(String content) { this.contentDelta = content; }

    public String getCommitMessage() { return commitMessage; }
    public void setCommitMessage(String commitMessage) { this.commitMessage = commitMessage; }

    public VersionStatus getVersionStatus() { return versionStatus; }
    public void setVersionStatus(VersionStatus versionStatus) { this.versionStatus = versionStatus; }

    public String getStatus() {
        return versionStatus != null ? versionStatus.name() : "DRAFT";
    }

    public String getAuthorUsername() { return authorUsername; }
    public void setAuthorUsername(String authorUsername) { this.authorUsername = authorUsername; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public ReviewDecision getReviewDecision() { return reviewDecision; }
    public void setReviewDecision(ReviewDecision reviewDecision) { this.reviewDecision = reviewDecision; }

    public String getReviewerUsername() { return reviewerUsername; }
    public void setReviewerUsername(String reviewerUsername) { this.reviewerUsername = reviewerUsername; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private Long documentId;
        private String documentTitle;
        private int versionNumber;
        private String contentDelta;
        private String commitMessage;
        private VersionStatus versionStatus = VersionStatus.DRAFT;
        private String authorUsername;
        private LocalDateTime createdAt;
        private ReviewDecision reviewDecision;
        private String reviewerUsername;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder documentId(Long documentId) { this.documentId = documentId; return this; }
        public Builder documentTitle(String documentTitle) { this.documentTitle = documentTitle; return this; }
        public Builder versionNumber(int versionNumber) { this.versionNumber = versionNumber; return this; }
        public Builder contentDelta(String contentDelta) { this.contentDelta = contentDelta; return this; }
        public Builder content(String content) { this.contentDelta = content; return this; }
        public Builder commitMessage(String commitMessage) { this.commitMessage = commitMessage; return this; }
        public Builder versionStatus(VersionStatus active) { this.versionStatus = active; return this; }
        public Builder versionStatus(String statusStr) {
            if (statusStr != null) {
                try {
                    this.versionStatus = VersionStatus.valueOf(statusStr.toUpperCase());
                } catch (Exception ignored) {}
            }
            return this;
        }
        public Builder status(String statusStr) { return versionStatus(statusStr); }
        public Builder authorUsername(String authorUsername) { this.authorUsername = authorUsername; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public Builder reviewDecision(ReviewDecision reviewDecision) { this.reviewDecision = reviewDecision; return this; }
        public Builder reviewDecision(String decisionStr) {
            if (decisionStr != null) {
                try {
                    this.reviewDecision = ReviewDecision.valueOf(decisionStr.toUpperCase());
                } catch (Exception ignored) {}
            }
            return this;
        }
        public Builder reviewerUsername(String reviewerUsername) { this.reviewerUsername = reviewerUsername; return this; }

        public VersionResponseDto build() {
            return new VersionResponseDto(id, documentId, documentTitle, versionNumber, contentDelta, commitMessage, versionStatus, authorUsername, createdAt, reviewDecision, reviewerUsername);
        }
        public Builder versionStatus(WorkspaceStatus active) {
            // TODO Auto-generated method stub
            throw new UnsupportedOperationException("Unimplemented method 'versionStatus'");
        }
    }
}