package com.example.demo.entity;

import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "review_cycles")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReviewCycle {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "version_id",nullable = false,unique = true)
    private DocumentVersion version;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="reviewer_id",nullable = false)
    private SystemUser assignedReviewer;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false,length = 50)
    private ReviewDecision decision;
    @Column(name = "feedback_notes",columnDefinition = "TEXT")
    private String feedbackNotes;
    @CreationTimestamp
    private LocalDateTime openedAt;
    private LocalDateTime closedAt;
    
}
