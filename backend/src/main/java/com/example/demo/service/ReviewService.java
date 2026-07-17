package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.dto.ReviewCycleResponseDto;
import com.example.demo.dto.ReviewDecisionDto;
import com.example.demo.entity.ReviewCycle;
import com.example.demo.entity.ReviewDecision;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.VersionStatus;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.DocumentRepository;
import com.example.demo.repository.DocumentVersionRepository;
import com.example.demo.repository.ReviewCycleRepository;
import com.example.demo.repository.SystemUserRepository;

@Service
public class ReviewService {

    @Autowired
    ReviewCycleRepository reviewCycleRepository;

    @Autowired
    SystemUserRepository systemUserRepository;

    @Autowired
    DocumentVersionRepository documentVersionRepository;

    @Autowired 
    DocumentRepository documentRepository;

    public List<ReviewCycleResponseDto> getPendingReview(String username) throws ResourceNotFoundException
    {
         SystemUser user=systemUserRepository.findByUsername(username).orElseThrow(()->new ResourceNotFoundException("Username not found."));

         List<ReviewCycle> reviewCycles=reviewCycleRepository.findByAssignedReviewerAndDecision(user, ReviewDecision.PENDING);

         List<ReviewCycleResponseDto> dtos=new ArrayList<>();

         for(ReviewCycle review:reviewCycles)
         {
            ReviewCycleResponseDto dto=new ReviewCycleResponseDto();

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
            
             dtos.add(dto);

         }

         return dtos;
         
    }

    public List<ReviewCycleResponseDto> getAllPendingReviews()
    {
        
         List<ReviewCycle> reviewCycles=reviewCycleRepository.findByDecisionOrderByOpenedAtDesc(ReviewDecision.PENDING);

         List<ReviewCycleResponseDto> dtos=new ArrayList<>();

         for(ReviewCycle review:reviewCycles)
         {
            ReviewCycleResponseDto dto=new ReviewCycleResponseDto();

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
            
             dtos.add(dto);

         }

         return dtos;
         
    }

    public ReviewCycleResponseDto getReviewById(Long reviewId) throws ResourceNotFoundException
    {
        ReviewCycle review=reviewCycleRepository.findById(reviewId).orElseThrow(()-> new ResourceNotFoundException("Review Not Found"));

        ReviewCycleResponseDto  dto=new ReviewCycleResponseDto();
        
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

    public ReviewCycleResponseDto finalizeReview(Long reviewId,ReviewDecisionDto dto,String username) throws ResourceNotFoundException
    {

        ReviewCycle review=reviewCycleRepository.findById(reviewId).orElseThrow(()->new ResourceNotFoundException("Review Not Found"));

        SystemUser reviewer=systemUserRepository.findByUsername(username).orElseThrow(()-> new ResourceNotFoundException("User not found"));

        if(!review.getAssignedReviewer().getId().equals(reviewer.getId()))
        {
            throw new RuntimeException("You are not assigned to any review");
        }

         review.setDecision(dto.getDecision());
         review.setFeedbackNotes(dto.getFeedbackNotes());
         review.setClosedAt(java.time.LocalDateTime.now());
     
         if (dto.getDecision() == ReviewDecision.APPROVED) {
             review.getVersion().setVersionStatus(VersionStatus.APPROVED);
         } else if (dto.getDecision() == ReviewDecision.REJECTED) {
             review.getVersion().setVersionStatus(VersionStatus.REJECTED);
         }
     
         documentVersionRepository.save(review.getVersion());
         review = reviewCycleRepository.save(review);

         ReviewCycleResponseDto  dto1=new ReviewCycleResponseDto();
        
         dto1.setId(review.getId());
         dto1.setDocumentId(review.getVersion().getDocument().getId());
         dto1.setDocumentTitle(review.getVersion().getDocument().getTitle());
         dto1.setVersionId(review.getVersion().getId());
         dto1.setVersionNumber(review.getVersion().getVersionNumber());
         dto1.setReviewerUsername(review.getAssignedReviewer().getUsername());
         dto1.setDecision(review.getDecision());
         dto1.setFeedbackNotes(review.getFeedbackNotes());
         dto1.setOpenedAt(review.getOpenedAt());
         dto1.setClosedAt(review.getClosedAt());
        
         return dto1;

    }

    public ReviewCycleResponseDto escalateReview(Long reviewId,String username) throws ResourceNotFoundException
    {
        
        ReviewCycle review=reviewCycleRepository.findById(reviewId).orElseThrow(()->new ResourceNotFoundException("Review Not Found"));

        SystemUser reviewer=systemUserRepository.findByUsername(username).orElseThrow(()-> new ResourceNotFoundException("User not found"));

        if(!review.getAssignedReviewer().getId().equals(reviewer.getId()))
        {
            throw new RuntimeException("You are not assigned to any review");
        }

        if(review.getDecision()!=ReviewDecision.PENDING)
        {
            throw new RuntimeException("Only Pending can  be escalated");
        }

        review=reviewCycleRepository.save(review);

         ReviewCycleResponseDto  dto1=new ReviewCycleResponseDto();
        
         dto1.setId(review.getId());
         dto1.setDocumentId(review.getVersion().getDocument().getId());
         dto1.setDocumentTitle(review.getVersion().getDocument().getTitle());
         dto1.setVersionId(review.getVersion().getId());
         dto1.setVersionNumber(review.getVersion().getVersionNumber());
         dto1.setReviewerUsername(review.getAssignedReviewer().getUsername());
         dto1.setDecision(review.getDecision());
         dto1.setFeedbackNotes(review.getFeedbackNotes());
         dto1.setOpenedAt(review.getOpenedAt());
         dto1.setClosedAt(review.getClosedAt());
        
         return dto1;



    }
    
}
