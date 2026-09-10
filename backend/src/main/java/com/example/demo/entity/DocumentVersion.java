// package com.example.demo.entity;

// import java.time.LocalDateTime;

// import org.hibernate.annotations.CreationTimestamp;

// import jakarta.persistence.Column;
// import jakarta.persistence.Entity;
// import jakarta.persistence.EnumType;
// import jakarta.persistence.Enumerated;
// import jakarta.persistence.FetchType;
// import jakarta.persistence.GeneratedValue;
// import jakarta.persistence.GenerationType;
// import jakarta.persistence.Id;
// import jakarta.persistence.JoinColumn;
// import jakarta.persistence.Lob;
// import jakarta.persistence.ManyToOne;
// import jakarta.persistence.Table;
// import jakarta.persistence.UniqueConstraint;
// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.NoArgsConstructor;

// @Entity
// @Table(name = "document_versions",uniqueConstraints = @UniqueConstraint(columnNames = {"document_id","version_number"}))
// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// public class DocumentVersion {
//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;
//     @ManyToOne(fetch = FetchType.LAZY)
//     @JoinColumn(name = "document_id",nullable = false)
//     private Document document;
//     @Column(name="version_number",nullable = false)
//     private int versionNumber;
//     @Column(name = "content_delta",columnDefinition = "LONGTEXT",nullable = false)
//     private String contentDelta;
//     @Column(name = "commit_message",length = 500)
//     private String commitMessage;
//     @Enumerated(EnumType.STRING)
//     @Column(name = "version_status",nullable = false,length = 50)
//     private VersionStatus versionStatus;
//     @ManyToOne(fetch = FetchType.LAZY)
//     @JoinColumn(name = "author_id",nullable = false)
//     private SystemUser author;
//     @CreationTimestamp
//     private LocalDateTime createdAt;
    
// }
package com.example.demo.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "document_versions", uniqueConstraints = @UniqueConstraint(columnNames = {"document_id", "version_number"}))
public class DocumentVersion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "document_id", nullable = false)
    @JsonIgnore
    private Document document;

    @Column(name = "version_number", nullable = false)
    private int versionNumber;

    @Column(name = "content_delta", columnDefinition = "LONGTEXT", nullable = false)
    private String contentDelta;

    @Column(name = "commit_message", length = 500)
    private String commitMessage;

    @Enumerated(EnumType.STRING)
    @Column(name = "version_status", nullable = false, length = 50)
    private VersionStatus versionStatus = VersionStatus.DRAFT;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "author_id", nullable = false)
    private SystemUser author;

    private String authorUsername;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    public DocumentVersion() {}

    public DocumentVersion(Long id, Document document, int versionNumber, String contentDelta, String commitMessage, VersionStatus versionStatus, SystemUser author, LocalDateTime createdAt) {
        this.id = id;
        this.document = document;
        this.versionNumber = versionNumber;
        this.contentDelta = contentDelta;
        this.commitMessage = commitMessage;
        this.versionStatus = versionStatus != null ? versionStatus : VersionStatus.DRAFT;
        this.author = author;
        this.authorUsername = author != null ? author.getUsername() : null;
        this.createdAt = createdAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Document getDocument() { return document; }
    public void setDocument(Document document) { this.document = document; }

    public int getVersionNumber() { return versionNumber; }
    public void setVersionNumber(int versionNumber) { this.versionNumber = versionNumber; }

    public String getContentDelta() { return contentDelta; }
    public void setContentDelta(String contentDelta) { this.contentDelta = contentDelta; }

    public String getContent() { return contentDelta; }
    public void setContent(String content) { this.contentDelta = content; }

    public String getCommitMessage() { return commitMessage; }
    public void setCommitMessage(String commitMessage) { this.commitMessage = commitMessage; }

    public VersionStatus getVersionStatus() { return versionStatus; }
    public void setVersionStatus(VersionStatus versionStatus) { this.versionStatus = versionStatus; }

    public String getStatus() {
        return versionStatus != null ? versionStatus.name() : "DRAFT";
    }
    public void setStatus(String statusStr) {
        if (statusStr != null) {
            try {
                this.versionStatus = VersionStatus.valueOf(statusStr.toUpperCase());
            } catch (Exception e) {
                this.versionStatus = VersionStatus.DRAFT;
            }
        }
    }

    public SystemUser getAuthor() { return author; }
    public void setAuthor(SystemUser author) {
        this.author = author;
        if (author != null) {
            this.authorUsername = author.getUsername();
        }
    }

    public String getAuthorUsername() {
        if (author != null) return author.getUsername();
        return authorUsername;
    }
    public void setAuthorUsername(String authorUsername) { this.authorUsername = authorUsername; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private Document document;
        private int versionNumber;
        private String contentDelta;
        private String commitMessage;
        private VersionStatus versionStatus = VersionStatus.DRAFT;
        private SystemUser author;
        private String authorUsername;
        private LocalDateTime createdAt;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder document(Document document) { this.document = document; return this; }
        public Builder versionNumber(int versionNumber) { this.versionNumber = versionNumber; return this; }
        public Builder contentDelta(String contentDelta) { this.contentDelta = contentDelta; return this; }
        public Builder content(String content) { this.contentDelta = content; return this; }
        public Builder commitMessage(String commitMessage) { this.commitMessage = commitMessage; return this; }
        public Builder versionStatus(VersionStatus versionStatus) { this.versionStatus = versionStatus; return this; }
        public Builder status(String statusStr) {
            if (statusStr != null) {
                try {
                    this.versionStatus = VersionStatus.valueOf(statusStr.toUpperCase());
                } catch (Exception e) {
                    this.versionStatus = VersionStatus.DRAFT;
                }
            }
            return this;
        }
        public Builder author(SystemUser author) { this.author = author; return this; }
        public Builder authorUsername(String authorUsername) { this.authorUsername = authorUsername; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public DocumentVersion build() {
            DocumentVersion v = new DocumentVersion(id, document, versionNumber, contentDelta, commitMessage, versionStatus, author, createdAt);
            if (authorUsername != null) v.setAuthorUsername(authorUsername);
            return v;
        }
    }
}