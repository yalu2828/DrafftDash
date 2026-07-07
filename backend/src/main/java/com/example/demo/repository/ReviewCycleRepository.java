package com.example.demo.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.DocumentVersion;
import com.example.demo.entity.ReviewCycle;
import com.example.demo.entity.ReviewDecision;
import com.example.demo.entity.SystemUser;

@Repository
public interface ReviewCycleRepository extends JpaRepository<ReviewCycle,Long> {
    List<ReviewCycle> findByAssignedReviewerAndDecision(SystemUser reviewer,ReviewDecision decision);
    Optional<ReviewCycle> findByVersion(DocumentVersion version);
    List<ReviewCycle> findByDecisionOrderByOpenedAtDesc(ReviewDecision decision);
    Long countByDecision(ReviewDecision decision);
    boolean existsByVersionAndDecision(DocumentVersion version,ReviewDecision decision);
    
}
