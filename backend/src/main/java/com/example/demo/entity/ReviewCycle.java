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
    
}
