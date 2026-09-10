// package com.example.demo.entity;

// import java.time.LocalDateTime;

// import org.hibernate.annotations.CreationTimestamp;

// import jakarta.persistence.Column;
// import jakarta.persistence.Entity;
// import jakarta.persistence.EnumType;
// import jakarta.persistence.Enumerated;
// import jakarta.persistence.FetchType;
// import jakarta.persistence.GeneratedValue;
// import jakarta.persistence.GenerationType;
// import jakarta.persistence.Id;
// import jakarta.persistence.JoinColumn;
// import jakarta.persistence.ManyToOne;
// import jakarta.persistence.OneToOne;
// import jakarta.persistence.Table;
// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.NoArgsConstructor;

// @Entity
// @Table(name = "review_cycles")
// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// public class ReviewCycle {
//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;
//     @OneToOne(fetch = FetchType.LAZY)
//     @JoinColumn(name = "version_id",nullable = false,unique = true)
//     private DocumentVersion version;
//     @ManyToOne(fetch = FetchType.LAZY)
//     @JoinColumn(name="reviewer_id",nullable = false)
//     private SystemUser assignedReviewer;
//     @Enumerated(EnumType.STRING)
//     @Column(nullable = false,length = 50)
//     private ReviewDecision decision;
//     @Column(name = "feedback_notes",columnDefinition = "TEXT")
//     private String feedbackNotes;
//     @CreationTimestamp
//     private LocalDateTime openedAt;
//     private LocalDateTime closedAt;
    
// }
package com.example.demo.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "review_cycles")
public class ReviewCycle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "version_id", nullable = false, unique = true)
    private DocumentVersion version;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reviewer_id", nullable = false)
    private SystemUser assignedReviewer;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private ReviewDecision decision = ReviewDecision.PENDING;

    @Column(name = "feedback_notes", columnDefinition = "TEXT")
    private String feedbackNotes;

    @CreationTimestamp
    @Column(name = "opened_at", updatable = false)
    private LocalDateTime openedAt;

    @Column(name = "closed_at")
    private LocalDateTime closedAt;

    private String reviewerUsername;

    public ReviewCycle() {}

    public ReviewCycle(Long id, DocumentVersion version, SystemUser assignedReviewer, ReviewDecision decision, String feedbackNotes, LocalDateTime openedAt, LocalDateTime closedAt) {
        this.id = id;
        this.version = version;
        this.assignedReviewer = assignedReviewer;
        this.decision = decision != null ? decision : ReviewDecision.PENDING;
        this.feedbackNotes = feedbackNotes;
        this.openedAt = openedAt;
        this.closedAt = closedAt;
        this.reviewerUsername = assignedReviewer != null ? assignedReviewer.getUsername() : null;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public DocumentVersion getVersion() { return version; }
    public void setVersion(DocumentVersion version) { this.version = version; }

    public SystemUser getAssignedReviewer() { return assignedReviewer; }
    public void setAssignedReviewer(SystemUser assignedReviewer) {
        this.assignedReviewer = assignedReviewer;
        if (assignedReviewer != null) {
            this.reviewerUsername = assignedReviewer.getUsername();
        }
    }

    public String getReviewerUsername() {
        if (assignedReviewer != null) return assignedReviewer.getUsername();
        return reviewerUsername;
    }
    public void setReviewerUsername(String reviewerUsername) { this.reviewerUsername = reviewerUsername; }

    public ReviewDecision getDecision() { return decision; }
    public void setDecision(ReviewDecision decision) { this.decision = decision; }
    public void setDecision(String decisionStr) {
        if (decisionStr != null) {
            try {
                this.decision = ReviewDecision.valueOf(decisionStr.toUpperCase());
            } catch (Exception e) {
                this.decision = ReviewDecision.PENDING;
            }
        }
    }

    public String getFeedbackNotes() { return feedbackNotes; }
    public void setFeedbackNotes(String feedbackNotes) { this.feedbackNotes = feedbackNotes; }

    public LocalDateTime getOpenedAt() { return openedAt; }
    public void setOpenedAt(LocalDateTime openedAt) { this.openedAt = openedAt; }

    public LocalDateTime getClosedAt() { return closedAt; }
    public void setClosedAt(LocalDateTime closedAt) { this.closedAt = closedAt; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private DocumentVersion version;
        private SystemUser assignedReviewer;
        private ReviewDecision decision = ReviewDecision.PENDING;
        private String feedbackNotes;
        private LocalDateTime openedAt;
        private LocalDateTime closedAt;
        private String reviewerUsername;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder version(DocumentVersion version) { this.version = version; return this; }
        public Builder assignedReviewer(SystemUser assignedReviewer) { this.assignedReviewer = assignedReviewer; return this; }
        public Builder reviewerUsername(String reviewerUsername) { this.reviewerUsername = reviewerUsername; return this; }
        public Builder decision(ReviewDecision decision) { this.decision = decision; return this; }
        public Builder decision(String decisionStr) {
            if (decisionStr != null) {
                try {
                    this.decision = ReviewDecision.valueOf(decisionStr.toUpperCase());
                } catch (Exception e) {
                    this.decision = ReviewDecision.PENDING;
                }
            }
            return this;
        }
        public Builder feedbackNotes(String feedbackNotes) { this.feedbackNotes = feedbackNotes; return this; }
        public Builder openedAt(LocalDateTime openedAt) { this.openedAt = openedAt; return this; }
        public Builder closedAt(LocalDateTime closedAt) { this.closedAt = closedAt; return this; }

        public ReviewCycle build() {
            ReviewCycle r = new ReviewCycle(id, version, assignedReviewer, decision, feedbackNotes, openedAt, closedAt);
            if (reviewerUsername != null) r.setReviewerUsername(reviewerUsername);
            return r;
        }
    }
}