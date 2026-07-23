package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.ReviewCycleResponseDto;
import com.example.demo.dto.ReviewDecisionDto;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.service.ReviewService;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    @Autowired
    ReviewService ser;

    @GetMapping("/pending")
    public ResponseEntity<List<ReviewCycleResponseDto>> getPendingReview(@RequestParam String username) throws ResourceNotFoundException
    {
        List<ReviewCycleResponseDto>  dtos=ser.getPendingReview(username);
        return ResponseEntity.ok().body(dtos);
    }

    @GetMapping("/all-pending")
    public ResponseEntity<List<ReviewCycleResponseDto>> getAllPendingReviews()
    {
         List<ReviewCycleResponseDto>  dtos=ser.getAllPendingReviews();
        return ResponseEntity.ok().body(dtos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReviewCycleResponseDto> getReviewById(@PathVariable Long id) throws ResourceNotFoundException
    {
        ReviewCycleResponseDto dto=ser.getReviewById(id);
        return ResponseEntity.ok().body(dto);
    }

    @PostMapping("/{id}/decision")
    public ResponseEntity<ReviewCycleResponseDto> finalizeReview(@PathVariable Long id,@RequestBody ReviewDecisionDto dto,Authentication authentication)
    {
        ReviewCycleResponseDto dto2=ser.finalizeReview(id, dto, authentication.getName());
        return ResponseEntity.ok().body(dto2);
    }

    @PostMapping("/{id}/escalate")
    public ResponseEntity<ReviewCycleResponseDto> escalateReview(@PathVariable Long id,Authentication authentication)
    {
        ReviewCycleResponseDto dto=ser.escalateReview(id, authentication.getName());
        return ResponseEntity.ok().body(dto);
    }
    

    
    
}
