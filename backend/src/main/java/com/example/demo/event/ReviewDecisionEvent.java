package com.example.demo.event;

import java.time.LocalDateTime;

public class ReviewDecisionEvent {
    private final Long reviewId;
    private final Long documentId;
    private final String decision;
    private final String reviewerUsername;
    private final String feedbackNotes;
    private final LocalDateTime timestamp;

    public ReviewDecisionEvent(Long reviewId, Long documentId, String decision, String reviewerUsername, String feedbackNotes) {
        this.reviewId = reviewId;
        this.documentId = documentId;
        this.decision = decision;
        this.reviewerUsername = reviewerUsername;
        this.feedbackNotes = feedbackNotes;
        this.timestamp = LocalDateTime.now();
    }

    public Long getReviewId() { return reviewId; }
    public Long getDocumentId() { return documentId; }
    public String getDecision() { return decision; }
    public String getReviewerUsername() { return reviewerUsername; }
    public String getFeedbackNotes() { return feedbackNotes; }
    public LocalDateTime getTimestamp() { return timestamp; }
}