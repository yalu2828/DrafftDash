package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.dto.ReviewCycleResponseDto;
import com.example.demo.entity.ReviewCycle;
import com.example.demo.entity.ReviewDecision;
import com.example.demo.entity.SystemUser;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.DocumentRepository;
import com.example.demo.repository.ReviewCycleRepository;
import com.example.demo.repository.SystemUserRepository;

@Service
public class ReviewService {

    @Autowired
    ReviewCycleRepository reviewCycleRepository;

    @Autowired
    SystemUserRepository systemUserRepository;

    @Autowired 
    DocumentRepository documentRepository;

    List<ReviewCycleResponseDto> getPendingReview(String username) throws ResourceNotFoundException
    {
         SystemUser user=systemUserRepository.findByUsername(username).orElseThrow(()->new ResourceNotFoundException("Username not found."));

         List<ReviewCycle> reviewCycles=reviewCycleRepository.findByAssignedReviewerAndDecision(user, ReviewDecision.PENDING);

         List<ReviewCycleResponseDto> dtos=new ArrayList<>();

         for(ReviewCycle review:reviewCycles)
         {
            ReviewCycleResponseDto dto=new ReviewCycleResponseDto();

            
            dto.setReviewId(review.getId());
            dto.setVersionId(review.getVersion().getId());
            dto.setDocumentTitle(review.getVersion().getDocument().getTitle());
            dto.setReviewerUsername(review.getAssignedReviewer().getUsername());
            dto.setDecision(review.getDecision());
            dto.setReviewerComments(review.getReviewerComments());
            dto.setReviewedAt(review.getReviewedAt());
         }

         
    }
    
}
