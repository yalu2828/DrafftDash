// package com.example.demo.repository;

// import java.util.List;
// import java.util.Optional;

// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.stereotype.Repository;

// import com.example.demo.entity.DocumentVersion;
// import com.example.demo.entity.ReviewCycle;
// import com.example.demo.entity.ReviewDecision;
// import com.example.demo.entity.SystemUser;

// @Repository
// public interface ReviewCycleRepository extends JpaRepository<ReviewCycle,Long> {
//     List<ReviewCycle> findByAssignedReviewerAndDecision(SystemUser reviewer,ReviewDecision decision);
//     Optional<ReviewCycle> findByVersion(DocumentVersion version);
//     List<ReviewCycle> findByDecisionOrderByOpenedAtDesc(ReviewDecision decision);
//     Long countByDecision(ReviewDecision decision);
//     boolean existsByVersionAndDecision(DocumentVersion version,ReviewDecision decision);
    
// }
package com.example.demo.repository;

import com.example.demo.entity.DocumentVersion;
import com.example.demo.entity.ReviewCycle;
import com.example.demo.entity.ReviewDecision;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReviewCycleRepository extends JpaRepository<ReviewCycle, Long> {
    List<ReviewCycle> findByDecisionIsNull();
    List<ReviewCycle> findByReviewerUsernameAndDecisionIsNull(String reviewerUsername);
    List<ReviewCycle> findByVersionId(Long versionId);
    Optional<ReviewCycle> findByVersion(DocumentVersion version);
    List<ReviewCycle> findByDecision(ReviewDecision decision);
    List<ReviewCycle> findByDecisionOrderByOpenedAtDesc(ReviewDecision decision);
    long countByDecision(ReviewDecision decision);
    boolean existsByVersionAndDecision(DocumentVersion version, ReviewDecision decision);

    @Query("SELECT r FROM ReviewCycle r WHERE (r.reviewerUsername = :reviewer OR (r.assignedReviewer IS NOT NULL AND r.assignedReviewer.username = :reviewer)) AND (r.decision = com.example.demo.entity.ReviewDecision.PENDING OR r.decision IS NULL)")
    List<ReviewCycle> findPendingByReviewerUsername(@Param("reviewer") String reviewer);

    default List<ReviewCycle> findByAssignedReviewerAndDecision(String reviewer, String decision) {
        return findPendingByReviewerUsername(reviewer);
    }

    @Query("SELECT r FROM ReviewCycle r WHERE r.decision = com.example.demo.entity.ReviewDecision.ESCALATED")
    List<ReviewCycle> findEscalatedReviews();

    @Query("SELECT r FROM ReviewCycle r WHERE r.decision IS NULL OR r.decision = com.example.demo.entity.ReviewDecision.PENDING")
    List<ReviewCycle> findPendingReviews();
}