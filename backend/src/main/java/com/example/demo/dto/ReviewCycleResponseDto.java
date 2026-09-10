// package com.example.demo.dto;

// import java.time.LocalDateTime;

// import com.example.demo.entity.ReviewDecision;

// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.NoArgsConstructor;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// public class ReviewCycleResponseDto {
//     private Long id;
//     private Long documentId;
//     private String documentTitle;
//     private Long versionId;
//     private int versionNumber;
//     private String reviewerUsername;
//     private ReviewDecision decision;
//     private String feedbackNotes;
//     private LocalDateTime openedAt;
//     private LocalDateTime closedAt;
    
// }
package com.example.demo.dto;

import com.example.demo.entity.ReviewDecision;
import java.time.LocalDateTime;

public class ReviewCycleResponseDto {
    private Long id;
    private Long documentId;
    private String documentTitle;
    private Long versionId;
    private int versionNumber;
    private String reviewerUsername;
    private String decision;
    private String feedbackNotes;
    private LocalDateTime openedAt;
    private LocalDateTime closedAt;

    public ReviewCycleResponseDto() {}

    public ReviewCycleResponseDto(Long id, Long documentId, String documentTitle, Long versionId, int versionNumber, String reviewerUsername, String decision, String feedbackNotes, LocalDateTime openedAt, LocalDateTime closedAt) {
        this.id = id;
        this.documentId = documentId;
        this.documentTitle = documentTitle;
        this.versionId = versionId;
        this.versionNumber = versionNumber;
        this.reviewerUsername = reviewerUsername;
        this.decision = decision;
        this.feedbackNotes = feedbackNotes;
        this.openedAt = openedAt;
        this.closedAt = closedAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getDocumentId() { return documentId; }
    public void setDocumentId(Long documentId) { this.documentId = documentId; }
    public String getDocumentTitle() { return documentTitle; }
    public void setDocumentTitle(String documentTitle) { this.documentTitle = documentTitle; }
    public Long getVersionId() { return versionId; }
    public void setVersionId(Long versionId) { this.versionId = versionId; }
    public int getVersionNumber() { return versionNumber; }
    public void setVersionNumber(int versionNumber) { this.versionNumber = versionNumber; }
    public String getReviewerUsername() { return reviewerUsername; }
    public void setReviewerUsername(String reviewerUsername) { this.reviewerUsername = reviewerUsername; }
    public String getDecision() { return decision; }
    public void setDecision(String decision) { this.decision = decision; }
    public String getFeedbackNotes() { return feedbackNotes; }
    public void setFeedbackNotes(String feedbackNotes) { this.feedbackNotes = feedbackNotes; }
    public LocalDateTime getOpenedAt() { return openedAt; }
    public void setOpenedAt(LocalDateTime openedAt) { this.openedAt = openedAt; }
    public LocalDateTime getClosedAt() { return closedAt; }
    public void setClosedAt(LocalDateTime closedAt) { this.closedAt = closedAt; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private Long documentId;
        private String documentTitle;
        private Long versionId;
        private int versionNumber;
        private String reviewerUsername;
        private String decision;
        private String feedbackNotes;
        private LocalDateTime openedAt;
        private LocalDateTime closedAt;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder documentId(Long documentId) { this.documentId = documentId; return this; }
        public Builder documentTitle(String documentTitle) { this.documentTitle = documentTitle; return this; }
        public Builder versionId(Long versionId) { this.versionId = versionId; return this; }
        public Builder versionNumber(int versionNumber) { this.versionNumber = versionNumber; return this; }
        public Builder reviewerUsername(String reviewerUsername) { this.reviewerUsername = reviewerUsername; return this; }
        public Builder decision(String decision) { this.decision = decision; return this; }
        public Builder feedbackNotes(String feedbackNotes) { this.feedbackNotes = feedbackNotes; return this; }
        public Builder openedAt(LocalDateTime openedAt) { this.openedAt = openedAt; return this; }
        public Builder closedAt(LocalDateTime closedAt) { this.closedAt = closedAt; return this; }

        public ReviewCycleResponseDto build() {
            return new ReviewCycleResponseDto(id, documentId, documentTitle, versionId, versionNumber, reviewerUsername, decision, feedbackNotes, openedAt, closedAt);
        }
    }
}