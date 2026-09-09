package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.ReviewCycleResponseDto;
import com.example.demo.dto.ReviewDecisionDto;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.service.ReviewService;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    @Autowired
    private ReviewService ser;

    // =========================================================
    // Pending reviews for assigned reviewer
    // QUALITY REVIEWER ONLY
    // =========================================================
    @GetMapping("/pending")
    @PreAuthorize("hasRole('QUALITY_REVIEWER')")
    public ResponseEntity<List<ReviewCycleResponseDto>> getPendingReview(
            @RequestParam String username)
            throws ResourceNotFoundException {

        List<ReviewCycleResponseDto> dtos = ser.getPendingReview(username);
        return ResponseEntity.ok(dtos);
    }

    // =========================================================
    // All pending reviews
    // PROJECT DIRECTOR ONLY
    // =========================================================
    @GetMapping("/all-pending")
    @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
    public ResponseEntity<List<ReviewCycleResponseDto>> getAllPendingReviews() {

        List<ReviewCycleResponseDto> dtos = ser.getAllPendingReviews();
        return ResponseEntity.ok(dtos);
    }

    // =========================================================
    // View review details
    // Reviewer + Director
    // =========================================================
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('QUALITY_REVIEWER','PROJECT_DIRECTOR')")
    public ResponseEntity<ReviewCycleResponseDto> getReviewById(@PathVariable Long id)
            throws ResourceNotFoundException {

        ReviewCycleResponseDto dto = ser.getReviewById(id);
        return ResponseEntity.ok(dto);
    }

    // =========================================================
    // Approve / Reject Review
    // Reviewer + Director
    // =========================================================
    @PostMapping("/{id}/decision")
    @PreAuthorize("hasAnyRole('QUALITY_REVIEWER','PROJECT_DIRECTOR')")
    public ResponseEntity<ReviewCycleResponseDto> finalizeReview(
            @PathVariable Long id,
            @RequestBody ReviewDecisionDto dto,
            Authentication authentication) {

        ReviewCycleResponseDto response =
                ser.finalizeReview(id, dto, authentication.getName());

        return ResponseEntity.ok(response);
    }

    // =========================================================
    // Escalate Review
    // QUALITY REVIEWER ONLY
    // =========================================================
    @PostMapping("/{id}/escalate")
    @PreAuthorize("hasRole('QUALITY_REVIEWER')")
    public ResponseEntity<ReviewCycleResponseDto> escalateReview(
            @PathVariable Long id,
            Authentication authentication) {

        ReviewCycleResponseDto dto =
                ser.escalateReview(id, authentication.getName());

        return ResponseEntity.ok(dto);
    }
}