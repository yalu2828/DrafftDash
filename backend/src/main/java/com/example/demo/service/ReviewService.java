package com.example.demo.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.dto.ReviewCycleResponseDto;
import com.example.demo.dto.ReviewDecisionDto;
import com.example.demo.entity.Document;
import com.example.demo.entity.DocumentStatus;
import com.example.demo.entity.ReviewCycle;
import com.example.demo.entity.ReviewDecision;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.UserRole;
import com.example.demo.entity.VersionStatus;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.DocumentRepository;
import com.example.demo.repository.DocumentVersionRepository;
import com.example.demo.repository.ReviewCycleRepository;
import com.example.demo.repository.SystemUserRepository;

@Service
public class ReviewService {

    @Autowired
    private ReviewCycleRepository reviewCycleRepository;

    @Autowired
    private SystemUserRepository systemUserRepository;

    @Autowired
    private DocumentVersionRepository documentVersionRepository;

    @Autowired
    private DocumentRepository documentRepository;

    // =========================================================
    // Pending Reviews for Logged-in Reviewer
    // =========================================================
    public List<ReviewCycleResponseDto> getPendingReview(String username)
            throws ResourceNotFoundException {

        SystemUser reviewer = systemUserRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Reviewer not found"));

        List<ReviewCycle> reviewCycles =
                reviewCycleRepository.findByAssignedReviewerAndDecision(
                        reviewer,
                        ReviewDecision.PENDING);

        // Show only documents currently in review
        reviewCycles.removeIf(review ->
                review.getVersion().getDocument().getCurrentStatus() != DocumentStatus.IN_REVIEW);

        List<ReviewCycleResponseDto> dtos = new ArrayList<>();

        for (ReviewCycle review : reviewCycles) {
            dtos.add(convertToDto(review));
        }

        return dtos;
    }

    // =========================================================
    // All Pending Reviews (Director Dashboard)
    // =========================================================
    public List<ReviewCycleResponseDto> getAllPendingReviews() {

        List<ReviewCycle> reviewCycles =
                reviewCycleRepository.findByDecisionOrderByOpenedAtDesc(
                        ReviewDecision.PENDING);

        reviewCycles.removeIf(review ->
                review.getVersion().getDocument().getCurrentStatus() != DocumentStatus.IN_REVIEW);

        List<ReviewCycleResponseDto> dtos = new ArrayList<>();

        for (ReviewCycle review : reviewCycles) {
            dtos.add(convertToDto(review));
        }

        return dtos;
    }

    // =========================================================
    // Get Review by ID
    // =========================================================
    public ReviewCycleResponseDto getReviewById(Long reviewId)
            throws ResourceNotFoundException {

        ReviewCycle review = reviewCycleRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));

        return convertToDto(review);
    }

    // =========================================================
    // Approve / Reject Review
    // =========================================================
    public ReviewCycleResponseDto finalizeReview(
            Long reviewId,
            ReviewDecisionDto dto,
            String username)
            throws ResourceNotFoundException {

        ReviewCycle review = reviewCycleRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));

        SystemUser reviewer = systemUserRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Reviewer not found"));

        if (!review.getAssignedReviewer().getId().equals(reviewer.getId())) {
            throw new RuntimeException("You are not assigned to this review.");
        }

        review.setDecision(dto.getDecision());
        review.setFeedbackNotes(dto.getFeedbackNotes());
        review.setClosedAt(LocalDateTime.now());

        Document document = review.getVersion().getDocument();

        // Update Version + Document status
        if (dto.getDecision() == ReviewDecision.APPROVED) {

            review.getVersion().setVersionStatus(VersionStatus.APPROVED);
            document.setCurrentStatus(DocumentStatus.APPROVED);

        } else if (dto.getDecision() == ReviewDecision.REJECTED) {

            review.getVersion().setVersionStatus(VersionStatus.REJECTED);
            document.setCurrentStatus(DocumentStatus.REJECTED);
        }

        documentVersionRepository.save(review.getVersion());
        documentRepository.save(document);

        review = reviewCycleRepository.save(review);

        return convertToDto(review);
    }

    // =========================================================
    // Escalate Review to Project Director
    // =========================================================
    public ReviewCycleResponseDto escalateReview(
            Long reviewId,
            String username)
            throws ResourceNotFoundException {

        ReviewCycle review = reviewCycleRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));

        SystemUser reviewer = systemUserRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Reviewer not found"));

        if (!review.getAssignedReviewer().getId().equals(reviewer.getId())) {
            throw new RuntimeException("You are not assigned to this review.");
        }

        if (review.getDecision() != ReviewDecision.PENDING) {
            throw new RuntimeException("Only pending reviews can be escalated.");
        }

        // Find Project Director
        SystemUser director = systemUserRepository.findAll()
                .stream()
                .filter(user -> user.getRole() == UserRole.PROJECT_DIRECTOR)
                .findFirst()
                .orElseThrow(() ->
                        new ResourceNotFoundException("Project Director not found"));

        review.setAssignedReviewer(director);

        review = reviewCycleRepository.save(review);

        return convertToDto(review);
    }

    // =========================================================
    // Common DTO Converter
    // =========================================================
    private ReviewCycleResponseDto convertToDto(ReviewCycle review) {

        ReviewCycleResponseDto dto = new ReviewCycleResponseDto();

        dto.setId(review.getId());
        dto.setDocumentId(review.getVersion().getDocument().getId());
        dto.setDocumentTitle(review.getVersion().getDocument().getTitle());

        dto.setVersionId(review.getVersion().getId());
        dto.setVersionNumber(review.getVersion().getVersionNumber());

        dto.setReviewerUsername(review.getAssignedReviewer().getUsername());

        dto.setDecision(review.getDecision());
        dto.setFeedbackNotes(review.getFeedbackNotes());

        dto.setOpenedAt(review.getOpenedAt());
        dto.setClosedAt(review.getClosedAt());

        return dto;
    }
}