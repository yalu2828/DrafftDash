package com.example.demo.repository;

import com.example.demo.entity.DocumentVersion;
import com.example.demo.entity.ReviewCycle;
import com.example.demo.entity.ReviewDecision;
import com.example.demo.entity.SystemUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReviewCycleRepository extends JpaRepository<ReviewCycle, Long> {
    List<ReviewCycle> findByAssignedReviewerAndDecision(SystemUser reviewer, ReviewDecision decision);
    Optional<ReviewCycle> findByVersion(DocumentVersion version);
    List<ReviewCycle> findByDecisionOrderByOpenedAtDesc(ReviewDecision decision);
    long countByDecision(ReviewDecision decision);
    boolean existsByVersionAndDecision(DocumentVersion version, ReviewDecision decision);
}