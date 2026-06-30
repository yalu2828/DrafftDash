package com.example.demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "review_cycles")
public class ReviewCycle {
    @Id
    private Long id;
    @Enumerated(EnumType.STRING)
    private ReviewDecision decision;
    private String feedbackNotes;
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public ReviewDecision getDecision() {
        return decision;
    }
    public void setDecision(ReviewDecision decision) {
        this.decision = decision;
    }
    public String getFeedbackNotes() {
        return feedbackNotes;
    }
    public void setFeedbackNotes(String feedbackNotes) {
        this.feedbackNotes = feedbackNotes;
    }
    public ReviewCycle() {
    }
    public ReviewCycle(Long id, ReviewDecision decision, String feedbackNotes) {
        this.id = id;
        this.decision = decision;
        this.feedbackNotes = feedbackNotes;
    }

    
    
}
