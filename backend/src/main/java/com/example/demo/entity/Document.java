// package com.example.demo.entity;

// import java.time.LocalDateTime;

// import org.hibernate.annotations.CreationTimestamp;
// import org.hibernate.annotations.UpdateTimestamp;

// import jakarta.persistence.Column;
// import jakarta.persistence.Entity;
// import jakarta.persistence.EnumType;
// import jakarta.persistence.Enumerated;
// import jakarta.persistence.FetchType;
// import jakarta.persistence.GeneratedValue;
// import jakarta.persistence.GenerationType;
// import jakarta.persistence.Id;
// import jakarta.persistence.JoinColumn;
// import jakarta.persistence.ManyToOne;
// import jakarta.persistence.Table;
// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.NoArgsConstructor;

// @Entity
// @Table(name = "documents")
// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// public class Document {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;
//     @Column(nullable = false)
//     private String title;
//     @ManyToOne(fetch = FetchType.LAZY)
//     @JoinColumn(name = "Workspace_id",nullable = false)
//     private Workspace workspace;
//     @ManyToOne(fetch = FetchType.LAZY)
//     @JoinColumn(name = "created_by_id",nullable = false)
//     private SystemUser createdBy;
//     @ManyToOne(fetch = FetchType.LAZY)
//     @JoinColumn(name = "last_modified_by_id")
//     private SystemUser lastModifiedBy;
//     @CreationTimestamp
//     private LocalDateTime createdAt;
//     @UpdateTimestamp
//     private LocalDateTime updatedAt;
//     @Enumerated(EnumType.STRING)
//     @Column(name = "current_status",nullable = false,length = 50)
//     private DocumentStatus currentStatus;
    

    
    
    
// }
package com.example.demo.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "documents")
public class Document {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(length = 2000)
    private String description;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "workspace_id", nullable = false)
    private Workspace workspace;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "created_by_id", nullable = false)
    private SystemUser createdBy;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "last_modified_by_id")
    private SystemUser lastModifiedBy;

    @Enumerated(EnumType.STRING)
    @Column(name = "current_status", nullable = false, length = 50)
    private DocumentStatus currentStatus = DocumentStatus.DRAFT;

    private String authorUsername;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "document", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<DocumentVersion> versions = new ArrayList<>();

    public Document() {}

    public Document(Long id, String title, String description, Workspace workspace, SystemUser createdBy, SystemUser lastModifiedBy, DocumentStatus currentStatus, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.workspace = workspace;
        this.createdBy = createdBy;
        this.lastModifiedBy = lastModifiedBy;
        this.currentStatus = currentStatus != null ? currentStatus : DocumentStatus.DRAFT;
        this.authorUsername = createdBy != null ? createdBy.getUsername() : null;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Workspace getWorkspace() { return workspace; }
    public void setWorkspace(Workspace workspace) { this.workspace = workspace; }

    public SystemUser getCreatedBy() { return createdBy; }
    public void setCreatedBy(SystemUser createdBy) {
        this.createdBy = createdBy;
        if (createdBy != null) {
            this.authorUsername = createdBy.getUsername();
        }
    }

    public SystemUser getLastModifiedBy() { return lastModifiedBy; }
    public void setLastModifiedBy(SystemUser lastModifiedBy) { this.lastModifiedBy = lastModifiedBy; }

    public DocumentStatus getCurrentStatus() { return currentStatus; }
    public void setCurrentStatus(DocumentStatus currentStatus) { this.currentStatus = currentStatus; }

    // Backward-compatibility aliases
    public DocumentStatus getStatus() { return currentStatus; }
    public void setStatus(DocumentStatus status) { this.currentStatus = status; }

    public String getAuthorUsername() {
        if (createdBy != null) return createdBy.getUsername();
        return authorUsername;
    }
    public void setAuthorUsername(String authorUsername) { this.authorUsername = authorUsername; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public List<DocumentVersion> getVersions() { return versions; }
    public void setVersions(List<DocumentVersion> versions) { this.versions = versions; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String title;
        private String description;
        private Workspace workspace;
        private SystemUser createdBy;
        private SystemUser lastModifiedBy;
        private DocumentStatus currentStatus = DocumentStatus.DRAFT;
        private String authorUsername;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder title(String title) { this.title = title; return this; }
        public Builder description(String description) { this.description = description; return this; }
        public Builder workspace(Workspace workspace) { this.workspace = workspace; return this; }
        public Builder createdBy(SystemUser createdBy) { this.createdBy = createdBy; return this; }
        public Builder lastModifiedBy(SystemUser lastModifiedBy) { this.lastModifiedBy = lastModifiedBy; return this; }
        public Builder currentStatus(DocumentStatus currentStatus) { this.currentStatus = currentStatus; return this; }
        public Builder status(DocumentStatus status) { this.currentStatus = status; return this; }
        public Builder authorUsername(String authorUsername) { this.authorUsername = authorUsername; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public Builder updatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public Document build() {
            Document doc = new Document(id, title, description, workspace, createdBy, lastModifiedBy, currentStatus, createdAt, updatedAt);
            if (authorUsername != null) doc.setAuthorUsername(authorUsername);
            return doc;
        }
    }
}