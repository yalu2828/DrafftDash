// package com.example.demo.dto;

// import com.example.demo.entity.ReviewDecision;

// import jakarta.validation.constraints.NotNull;
// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.NoArgsConstructor;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// public class ReviewDecisionDto {
//     @NotNull
//     private ReviewDecision decision;
//     private String feedbackNotes;
    
// }
package com.example.demo.dto;

import com.example.demo.entity.ReviewDecision;
import jakarta.validation.constraints.NotNull;

public class ReviewDecisionDto {

    @NotNull(message = "Review decision is required")
    private ReviewDecision decision;

    private String feedbackNotes;

    public ReviewDecisionDto() {}

    public ReviewDecisionDto(ReviewDecision decision, String feedbackNotes) {
        this.decision = decision;
        this.feedbackNotes = feedbackNotes;
    }

    public ReviewDecision getDecision() { return decision; }
    public void setDecision(ReviewDecision decision) { this.decision = decision; }
    public void setDecision(String decisionStr) {
        if (decisionStr != null) {
            try {
                this.decision = ReviewDecision.valueOf(decisionStr.toUpperCase());
            } catch (Exception ignored) {}
        }
    }

    public String getFeedbackNotes() { return feedbackNotes; }
    public void setFeedbackNotes(String feedbackNotes) { this.feedbackNotes = feedbackNotes; }
}