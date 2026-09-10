package com.example.demo.service;

import com.example.demo.dto.ReviewDecisionDto;
import com.example.demo.dto.ReviewCycleResponseDto;
import com.example.demo.entity.*;
import com.example.demo.exception.BusinessValidationException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewCycleRepository reviewCycleRepository;
    private final SystemUserRepository userRepository;
    private final DocumentVersionRepository versionRepository;
    private final DocumentRepository documentRepository;
    private final AuditLogService auditLogService;

    public List<ReviewCycleResponseDto> getPendingReviews(String username) {
        SystemUser reviewer = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));
        return reviewCycleRepository.findByAssignedReviewerAndDecision(reviewer, ReviewDecision.PENDING)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public List<ReviewCycleResponseDto> getAllPendingReviews() {
        return reviewCycleRepository.findByDecisionOrderByOpenedAtDesc(ReviewDecision.PENDING)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public ReviewCycleResponseDto getReviewById(Long reviewId) {
        ReviewCycle cycle = reviewCycleRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review cycle not found: " + reviewId));
        return mapToDto(cycle);
    }

    @Transactional
    public ReviewCycleResponseDto finalizeReview(Long reviewId, ReviewDecisionDto dto, String username) {
        ReviewCycle cycle = reviewCycleRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review cycle not found: " + reviewId));
        SystemUser reviewer = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        if (cycle.getDecision() != ReviewDecision.PENDING) {
            throw new BusinessValidationException("Review cycle has already been resolved");
        }

        if (!cycle.getAssignedReviewer().getUsername().equals(username) && reviewer.getRole() != UserRole.PROJECT_DIRECTOR) {
            throw new BusinessValidationException("You are not assigned to review this cycle");
        }

        if (dto.getDecision() == ReviewDecision.REJECTED && (dto.getFeedbackNotes() == null || dto.getFeedbackNotes().trim().isEmpty())) {
            throw new BusinessValidationException("Feedback notes are mandatory when rejecting a version");
        }

        cycle.setDecision(dto.getDecision());
        cycle.setFeedbackNotes(dto.getFeedbackNotes());
        cycle.setClosedAt(LocalDateTime.now());

        DocumentVersion version = cycle.getVersion();
        Document doc = version.getDocument();

        if (dto.getDecision() == ReviewDecision.APPROVED) {
            version.setVersionStatus(VersionStatus.APPROVED);
            doc.setCurrentStatus(DocumentStatus.APPROVED);
        } else {
            version.setVersionStatus(VersionStatus.REJECTED);
            doc.setCurrentStatus(DocumentStatus.REJECTED);
        }

        versionRepository.save(version);
        documentRepository.save(doc);
        ReviewCycle savedCycle = reviewCycleRepository.save(cycle);

        auditLogService.recordAction(reviewer.getId(), AuditActionType.REVIEW_DECIDED, "ReviewCycle", cycle.getId(),
                "Review decided: " + dto.getDecision());

        return mapToDto(savedCycle);
    }

    @Transactional
    public ReviewCycleResponseDto escalateReview(Long reviewId, String username) {
        ReviewCycle cycle = reviewCycleRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review cycle not found: " + reviewId));

        if (cycle.getDecision() != ReviewDecision.PENDING) {
            throw new BusinessValidationException("Cannot escalate an already closed review cycle");
        }

        List<SystemUser> directors = userRepository.findByRole(UserRole.PROJECT_DIRECTOR);
        if (directors.isEmpty()) {
            throw new BusinessValidationException("No PROJECT_DIRECTOR available for escalation");
        }

        cycle.setAssignedReviewer(directors.get(0));
        ReviewCycle updated = reviewCycleRepository.save(cycle);

        return mapToDto(updated);
    }

    private ReviewCycleResponseDto mapToDto(ReviewCycle c) {
        return ReviewCycleResponseDto.builder()
                .id(c.getId())
                .documentId(c.getVersion().getDocument().getId())
                .documentTitle(c.getVersion().getDocument().getTitle())
                .versionId(c.getVersion().getId())
                .versionNumber(c.getVersion().getVersionNumber())
                .reviewerUsername(c.getAssignedReviewer() != null ? c.getAssignedReviewer().getUsername() : null)
                .decision(c.getDecision())
                .feedbackNotes(c.getFeedbackNotes())
                .openedAt(c.getOpenedAt())
                .closedAt(c.getClosedAt())
                .build();
    }
}