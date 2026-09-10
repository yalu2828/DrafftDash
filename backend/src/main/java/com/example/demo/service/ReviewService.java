// package com.example.demo.service;

// import java.time.LocalDateTime;
// import java.util.ArrayList;
// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import com.example.demo.dto.ReviewCycleResponseDto;
// import com.example.demo.dto.ReviewDecisionDto;
// import com.example.demo.entity.Document;
// import com.example.demo.entity.DocumentStatus;
// import com.example.demo.entity.ReviewCycle;
// import com.example.demo.entity.ReviewDecision;
// import com.example.demo.entity.SystemUser;
// import com.example.demo.entity.UserRole;
// import com.example.demo.entity.VersionStatus;
// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.repository.DocumentRepository;
// import com.example.demo.repository.DocumentVersionRepository;
// import com.example.demo.repository.ReviewCycleRepository;
// import com.example.demo.repository.SystemUserRepository;

// @Service
// public class ReviewService {

//     @Autowired
//     private ReviewCycleRepository reviewCycleRepository;

//     @Autowired
//     private SystemUserRepository systemUserRepository;

//     @Autowired
//     private DocumentVersionRepository documentVersionRepository;

//     @Autowired
//     private DocumentRepository documentRepository;

//     // =========================================================
//     // Pending Reviews for Logged-in Reviewer
//     // =========================================================
//     public List<ReviewCycleResponseDto> getPendingReview(String username)
//             throws ResourceNotFoundException {

//         SystemUser reviewer = systemUserRepository.findByUsername(username)
//                 .orElseThrow(() -> new ResourceNotFoundException("Reviewer not found"));

//         List<ReviewCycle> reviewCycles =
//                 reviewCycleRepository.findByAssignedReviewerAndDecision(
//                         reviewer,
//                         ReviewDecision.PENDING);

//         // Show only documents currently in review
//         reviewCycles.removeIf(review ->
//                 review.getVersion().getDocument().getCurrentStatus() != DocumentStatus.IN_REVIEW);

//         List<ReviewCycleResponseDto> dtos = new ArrayList<>();

//         for (ReviewCycle review : reviewCycles) {
//             dtos.add(convertToDto(review));
//         }

//         return dtos;
//     }

//     // =========================================================
//     // All Pending Reviews (Director Dashboard)
//     // =========================================================
//     public List<ReviewCycleResponseDto> getAllPendingReviews() {

//         List<ReviewCycle> reviewCycles =
//                 reviewCycleRepository.findByDecisionOrderByOpenedAtDesc(
//                         ReviewDecision.PENDING);

//         reviewCycles.removeIf(review ->
//                 review.getVersion().getDocument().getCurrentStatus() != DocumentStatus.IN_REVIEW);

//         List<ReviewCycleResponseDto> dtos = new ArrayList<>();

//         for (ReviewCycle review : reviewCycles) {
//             dtos.add(convertToDto(review));
//         }

//         return dtos;
//     }

//     // =========================================================
//     // Get Review by ID
//     // =========================================================
//     public ReviewCycleResponseDto getReviewById(Long reviewId)
//             throws ResourceNotFoundException {

//         ReviewCycle review = reviewCycleRepository.findById(reviewId)
//                 .orElseThrow(() -> new ResourceNotFoundException("Review not found"));

//         return convertToDto(review);
//     }

//     // =========================================================
//     // Approve / Reject Review
//     // =========================================================
//     public ReviewCycleResponseDto finalizeReview(
//             Long reviewId,
//             ReviewDecisionDto dto,
//             String username)
//             throws ResourceNotFoundException {

//         ReviewCycle review = reviewCycleRepository.findById(reviewId)
//                 .orElseThrow(() -> new ResourceNotFoundException("Review not found"));

//         SystemUser reviewer = systemUserRepository.findByUsername(username)
//                 .orElseThrow(() -> new ResourceNotFoundException("Reviewer not found"));

//         if (!review.getAssignedReviewer().getId().equals(reviewer.getId())) {
//             throw new RuntimeException("You are not assigned to this review.");
//         }

//         review.setDecision(dto.getDecision());
//         review.setFeedbackNotes(dto.getFeedbackNotes());
//         review.setClosedAt(LocalDateTime.now());

//         Document document = review.getVersion().getDocument();

//         // Update Version + Document status
//         if (dto.getDecision() == ReviewDecision.APPROVED) {

//             review.getVersion().setVersionStatus(VersionStatus.APPROVED);
//             document.setCurrentStatus(DocumentStatus.APPROVED);

//         } else if (dto.getDecision() == ReviewDecision.REJECTED) {

//             review.getVersion().setVersionStatus(VersionStatus.REJECTED);
//             document.setCurrentStatus(DocumentStatus.REJECTED);
//         }

//         documentVersionRepository.save(review.getVersion());
//         documentRepository.save(document);

//         review = reviewCycleRepository.save(review);

//         return convertToDto(review);
//     }

//     // =========================================================
//     // Escalate Review to Project Director
//     // =========================================================
//     public ReviewCycleResponseDto escalateReview(
//             Long reviewId,
//             String username)
//             throws ResourceNotFoundException {

//         ReviewCycle review = reviewCycleRepository.findById(reviewId)
//                 .orElseThrow(() -> new ResourceNotFoundException("Review not found"));

//         SystemUser reviewer = systemUserRepository.findByUsername(username)
//                 .orElseThrow(() -> new ResourceNotFoundException("Reviewer not found"));

//         if (!review.getAssignedReviewer().getId().equals(reviewer.getId())) {
//             throw new RuntimeException("You are not assigned to this review.");
//         }

//         if (review.getDecision() != ReviewDecision.PENDING) {
//             throw new RuntimeException("Only pending reviews can be escalated.");
//         }

//         // Find Project Director
//         SystemUser director = systemUserRepository.findAll()
//                 .stream()
//                 .filter(user -> user.getRole() == UserRole.PROJECT_DIRECTOR)
//                 .findFirst()
//                 .orElseThrow(() ->
//                         new ResourceNotFoundException("Project Director not found"));

//         review.setAssignedReviewer(director);

//         review = reviewCycleRepository.save(review);

//         return convertToDto(review);
//     }

//     // =========================================================
//     // Common DTO Converter
//     // =========================================================
//     private ReviewCycleResponseDto convertToDto(ReviewCycle review) {

//         ReviewCycleResponseDto dto = new ReviewCycleResponseDto();

//         dto.setId(review.getId());
//         dto.setDocumentId(review.getVersion().getDocument().getId());
//         dto.setDocumentTitle(review.getVersion().getDocument().getTitle());

//         dto.setVersionId(review.getVersion().getId());
//         dto.setVersionNumber(review.getVersion().getVersionNumber());

//         dto.setReviewerUsername(review.getAssignedReviewer().getUsername());

//         dto.setDecision(review.getDecision());
//         dto.setFeedbackNotes(review.getFeedbackNotes());

//         dto.setOpenedAt(review.getOpenedAt());
//         dto.setClosedAt(review.getClosedAt());

//         return dto;
//     }
// }

package com.example.demo.service;

import com.example.demo.dto.ReviewCycleResponseDto;
import com.example.demo.dto.ReviewDecisionDto;
import com.example.demo.entity.Document;
import com.example.demo.entity.DocumentStatus;
import com.example.demo.entity.ReviewCycle;
import com.example.demo.entity.ReviewDecision;
import com.example.demo.exception.BadRequestException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.DocumentRepository;
import com.example.demo.repository.ReviewCycleRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ReviewService {

    private final ReviewCycleRepository reviewCycleRepository;
    private final DocumentRepository documentRepository;
    private final AuditService auditService;

    public ReviewService(ReviewCycleRepository reviewCycleRepository,
                         DocumentRepository documentRepository,
                         AuditService auditService) {
        this.reviewCycleRepository = reviewCycleRepository;
        this.documentRepository = documentRepository;
        this.auditService = auditService;
    }

    @Transactional(readOnly = true)
    public List<ReviewCycleResponseDto> getPendingReview(String username) {
        List<ReviewCycle> list;
        if (username == null || username.isBlank()) {
            list = reviewCycleRepository.findPendingReviews();
        } else {
            list = reviewCycleRepository.findByAssignedReviewerAndDecision(username, "PENDING");
            if (list.isEmpty()) {
                list = reviewCycleRepository.findByReviewerUsernameAndDecisionIsNull(username);
            }
            if (list.isEmpty()) {
                list = reviewCycleRepository.findPendingReviews();
            }
        }
        return list.stream()
                .filter(r -> r.getVersion() != null && r.getVersion().getDocument() != null && r.getVersion().getDocument().getCurrentStatus() == DocumentStatus.IN_REVIEW)
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<ReviewCycleResponseDto> getPendingReviews(String username) {
        return getPendingReview(username);
    }

    @Transactional(readOnly = true)
    public List<ReviewCycleResponseDto> getAllPendingReviews() {
        List<ReviewCycle> pending = reviewCycleRepository.findPendingReviews();
        List<ReviewCycle> escalated = reviewCycleRepository.findEscalatedReviews();
        Map<Long, ReviewCycle> map = new HashMap<>();
        for (ReviewCycle r : pending) map.put(r.getId(), r);
        for (ReviewCycle r : escalated) map.put(r.getId(), r);
        return map.values().stream()
                .filter(r -> r.getVersion() != null && r.getVersion().getDocument() != null && r.getVersion().getDocument().getCurrentStatus() == DocumentStatus.IN_REVIEW)
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ReviewCycleResponseDto getReviewById(Long id) {
        ReviewCycle cycle = reviewCycleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review cycle not found with id: " + id));
        return mapToDto(cycle);
    }

    @Transactional
    public ReviewCycleResponseDto finalizeReview(Long id, ReviewDecisionDto dto, String reviewerUsername) {
        ReviewCycle cycle = reviewCycleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review cycle not found with id: " + id));

        Document doc = cycle.getVersion().getDocument();
        if (doc.getCurrentStatus() != DocumentStatus.IN_REVIEW) {
            throw new BadRequestException("Document must be in IN_REVIEW status to review or record a decision. Current status: " + doc.getCurrentStatus());
        }

        ReviewDecision decision = dto.getDecision() != null ? dto.getDecision() : ReviewDecision.APPROVED;
        if (decision == ReviewDecision.REJECTED && (dto.getFeedbackNotes() == null || dto.getFeedbackNotes().isBlank())) {
            throw new BadRequestException("Feedback notes are required when rejecting a document version.");
        }

        cycle.setDecision(decision);
        cycle.setFeedbackNotes(dto.getFeedbackNotes());
        cycle.setClosedAt(LocalDateTime.now());
        if (reviewerUsername != null) cycle.setReviewerUsername(reviewerUsername);

        cycle = reviewCycleRepository.save(cycle);

        if (decision == ReviewDecision.APPROVED) {
            doc.setCurrentStatus(DocumentStatus.APPROVED);
            cycle.getVersion().setStatus("APPROVED");
            auditService.log(reviewerUsername, "REVIEW_APPROVED", "ReviewCycle", cycle.getId(),
                    "Approved review for document: " + doc.getTitle());
        } else {
            doc.setCurrentStatus(DocumentStatus.REJECTED);
            cycle.getVersion().setStatus("REJECTED");
            auditService.log(reviewerUsername, "REVIEW_REJECTED", "ReviewCycle", cycle.getId(),
                    "Rejected review for document: " + doc.getTitle() + " - " + dto.getFeedbackNotes());
        }
        documentRepository.save(doc);

        return mapToDto(cycle);
    }

    @Transactional
    public ReviewCycleResponseDto submitDecision(Long id, ReviewDecisionDto dto, String reviewerUsername) {
        return finalizeReview(id, dto, reviewerUsername);
    }

    @Transactional
    public ReviewCycleResponseDto escalateReview(Long id, String currentUsername) {
        ReviewCycle cycle = reviewCycleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review cycle not found with id: " + id));

        cycle.setDecision(ReviewDecision.ESCALATED);
        cycle.setReviewerUsername("director");
        cycle = reviewCycleRepository.save(cycle);

        auditService.log(currentUsername, "REVIEW_ESCALATED", "ReviewCycle", cycle.getId(),
                "Escalated review cycle #" + id + " to Project Director");

        return mapToDto(cycle);
    }

    private ReviewCycleResponseDto mapToDto(ReviewCycle r) {
        Document doc = r.getVersion().getDocument();
        return ReviewCycleResponseDto.builder()
                .id(r.getId())
                .documentId(doc.getId())
                .documentTitle(doc.getTitle())
                .versionId(r.getVersion().getId())
                .versionNumber(r.getVersion().getVersionNumber())
                .reviewerUsername(r.getReviewerUsername())
                .decision(r.getDecision() != null ? r.getDecision().name() : "PENDING")
                .feedbackNotes(r.getFeedbackNotes())
                .openedAt(r.getOpenedAt())
                .closedAt(r.getClosedAt())
                .build();
    }
}