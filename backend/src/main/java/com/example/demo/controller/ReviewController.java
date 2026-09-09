// package com.example.demo.controller;

// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.security.core.Authentication;
// import org.springframework.web.bind.annotation.*;

// import com.example.demo.dto.ReviewCycleResponseDto;
// import com.example.demo.dto.ReviewDecisionDto;
// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.service.ReviewService;

// @RestController
// @RequestMapping("/api/reviews")
// public class ReviewController {

//     @Autowired
//     private ReviewService ser;

//     // =========================================================
//     // Pending reviews assigned to the logged-in reviewer
//     // QUALITY REVIEWER ONLY
//     // =========================================================
//     @GetMapping("/pending")
//     @PreAuthorize("hasRole('QUALITY_REVIEWER')")
//     public ResponseEntity<List<ReviewCycleResponseDto>> getPendingReview(
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         String username = authentication.getName();

//         List<ReviewCycleResponseDto> reviews =
//                 ser.getPendingReview(username);

//         return ResponseEntity.ok(reviews);
//     }

//     // =========================================================
//     // View all pending reviews
//     // PROJECT DIRECTOR ONLY
//     // =========================================================
//     @GetMapping("/all-pending")
//     @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
//     public ResponseEntity<List<ReviewCycleResponseDto>> getAllPendingReviews() {

//         List<ReviewCycleResponseDto> reviews =
//                 ser.getAllPendingReviews();

//         return ResponseEntity.ok(reviews);
//     }

//     // =========================================================
//     // View review details
//     // Reviewer + Director
//     // =========================================================
//     @GetMapping("/{id}")
//     @PreAuthorize("hasAnyRole('QUALITY_REVIEWER','PROJECT_DIRECTOR')")
//     public ResponseEntity<ReviewCycleResponseDto> getReviewById(
//             @PathVariable Long id)
//             throws ResourceNotFoundException {

//         ReviewCycleResponseDto review =
//                 ser.getReviewById(id);

//         return ResponseEntity.ok(review);
//     }

//     // =========================================================
//     // Approve / Reject Review
//     // Reviewer + Director
//     // =========================================================
//     @PostMapping("/{id}/decision")
//     @PreAuthorize("hasAnyRole('QUALITY_REVIEWER','PROJECT_DIRECTOR')")
//     public ResponseEntity<ReviewCycleResponseDto> finalizeReview(
//             @PathVariable Long id,
//             @RequestBody ReviewDecisionDto dto,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         ReviewCycleResponseDto review =
//                 ser.finalizeReview(id, dto, authentication.getName());

//         return ResponseEntity.ok(review);
//     }

//     // =========================================================
//     // Escalate Review to Project Director
//     // QUALITY REVIEWER ONLY
//     // =========================================================
//     @PostMapping("/{id}/escalate")
//     @PreAuthorize("hasRole('QUALITY_REVIEWER')")
//     public ResponseEntity<ReviewCycleResponseDto> escalateReview(
//             @PathVariable Long id,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         ReviewCycleResponseDto review =
//                 ser.escalateReview(id, authentication.getName());

//         return ResponseEntity.ok(review);
//     }
// }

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
    // Reviews assigned to logged-in Reviewer
    // QUALITY REVIEWER ONLY
    // =========================================================
    @GetMapping("/pending")
    @PreAuthorize("hasRole('QUALITY_REVIEWER')")
    public ResponseEntity<List<ReviewCycleResponseDto>> getPendingReviews(
            Authentication authentication)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(
                ser.getPendingReview(authentication.getName()));
    }

    // =========================================================
    // All pending reviews (Director Dashboard)
    // PROJECT DIRECTOR ONLY
    // =========================================================
    @GetMapping("/all-pending")
    @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
    public ResponseEntity<List<ReviewCycleResponseDto>> getAllPendingReviews()
            throws ResourceNotFoundException {

        return ResponseEntity.ok(
                ser.getAllPendingReviews());
    }

    // =========================================================
    // Review Details
    // Reviewer + Director
    // =========================================================
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('QUALITY_REVIEWER','PROJECT_DIRECTOR')")
    public ResponseEntity<ReviewCycleResponseDto> getReviewById(
            @PathVariable Long id)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(
                ser.getReviewById(id));
    }

    // =========================================================
    // Approve / Reject Review
    // Reviewer ONLY
    // =========================================================
    @PostMapping("/{id}/decision")
    @PreAuthorize("hasRole('QUALITY_REVIEWER')")
    public ResponseEntity<ReviewCycleResponseDto> finalizeReview(
            @PathVariable Long id,
            @RequestBody ReviewDecisionDto dto,
            Authentication authentication)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(
                ser.finalizeReview(id, dto, authentication.getName()));
    }

    // =========================================================
    // Escalate Review
    // Reviewer ONLY
    // =========================================================
    @PostMapping("/{id}/escalate")
    @PreAuthorize("hasRole('QUALITY_REVIEWER')")
    public ResponseEntity<ReviewCycleResponseDto> escalateReview(
            @PathVariable Long id,
            Authentication authentication)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(
                ser.escalateReview(id, authentication.getName()));
    }
}