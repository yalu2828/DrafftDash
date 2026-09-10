package com.example.demo.event;

import java.time.LocalDateTime;

public class VersionSubmittedEvent {
    private final Long documentId;
    private final Long versionId;
    private final String authorUsername;
    private final String documentTitle;
    private final LocalDateTime timestamp;

    public VersionSubmittedEvent(Long documentId, Long versionId, String authorUsername, String documentTitle) {
        this.documentId = documentId;
        this.versionId = versionId;
        this.authorUsername = authorUsername;
        this.documentTitle = documentTitle;
        this.timestamp = LocalDateTime.now();
    }

    public Long getDocumentId() { return documentId; }
    public Long getVersionId() { return versionId; }
    public String getAuthorUsername() { return authorUsername; }
    public String getDocumentTitle() { return documentTitle; }
    public LocalDateTime getTimestamp() { return timestamp; }
}