package com.example.demo.controller;

import com.example.demo.dto.ReviewCycleResponseDto;
import com.example.demo.dto.ReviewDecisionDto;
import com.example.demo.service.ReviewService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @GetMapping("/pending")
    @PreAuthorize("hasRole('QUALITY_REVIEWER')")
    public ResponseEntity<List<ReviewCycleResponseDto>> getPending(Authentication authentication) {
        return ResponseEntity.ok(reviewService.getPendingReviews(authentication.getName()));
    }

    @GetMapping("/all-pending")
    @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
    public ResponseEntity<List<ReviewCycleResponseDto>> getAllPending() {
        return ResponseEntity.ok(reviewService.getAllPendingReviews());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('PROJECT_DIRECTOR', 'QUALITY_REVIEWER')")
    public ResponseEntity<ReviewCycleResponseDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(reviewService.getReviewById(id));
    }

    @PostMapping("/{id}/decision")
    @PreAuthorize("hasRole('QUALITY_REVIEWER')")
    public ResponseEntity<ReviewCycleResponseDto> decide(@PathVariable Long id, @Valid @RequestBody ReviewDecisionDto dto, Authentication authentication) {
        return ResponseEntity.ok(reviewService.finalizeReview(id, dto, authentication.getName()));
    }

    @PostMapping("/{id}/escalate")
    @PreAuthorize("hasAnyRole('PROJECT_DIRECTOR', 'QUALITY_REVIEWER')")
    public ResponseEntity<ReviewCycleResponseDto> escalate(@PathVariable Long id, Authentication authentication) {
        return ResponseEntity.ok(reviewService.escalateReview(id, authentication.getName()));
    }
}