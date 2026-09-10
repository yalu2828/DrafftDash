package com.example.demo.event;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

@Component
public class DraftDashEventListener {
    private static final Logger log = LoggerFactory.getLogger(DraftDashEventListener.class);

    @EventListener
    public void onVersionSubmitted(VersionSubmittedEvent event) {
        log.info("Document version submitted: documentId={}, versionId={}, author={}",
                event.getDocumentId(), event.getVersionId(), event.getAuthorUsername());
    }

    @EventListener
    public void onReviewDecision(ReviewDecisionEvent event) {
        log.info("Review decision completed: reviewId={}, documentId={}, decision={}, reviewer={}",
                event.getReviewId(), event.getDocumentId(), event.getDecision(), event.getReviewerUsername());
    }
}