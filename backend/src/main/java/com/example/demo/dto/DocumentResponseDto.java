// package com.example.demo.dto;

// import java.time.LocalDateTime;

// import com.example.demo.entity.DocumentStatus;

// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.NoArgsConstructor;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// public class DocumentResponseDto {
//     private Long id;
//     private String title;
//     private Long workspaceId;
//     private String workspaceName;
//     private DocumentStatus currentStatus;
//     private String createdByUsername;
//     private String lastModifiedByUsername;
//     private LocalDateTime createdAt;
//     private LocalDateTime updatedTime;
    
// }
package com.example.demo.dto;

import com.example.demo.entity.DocumentStatus;
import java.time.LocalDateTime;

public class DocumentResponseDto {
    private Long id;
    private String title;
    private Long workspaceId;
    private String workspaceName;
    private DocumentStatus currentStatus;
    private String createdByUsername;
    private String lastModifiedByUsername;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private String description;

    public DocumentResponseDto() {}

    public DocumentResponseDto(Long id, String title, Long workspaceId, String workspaceName, DocumentStatus currentStatus, String createdByUsername, String lastModifiedByUsername, LocalDateTime createdAt, LocalDateTime updatedAt, String description) {
        this.id = id;
        this.title = title;
        this.workspaceId = workspaceId;
        this.workspaceName = workspaceName;
        this.currentStatus = currentStatus;
        this.createdByUsername = createdByUsername;
        this.lastModifiedByUsername = lastModifiedByUsername;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.description = description;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public Long getWorkspaceId() { return workspaceId; }
    public void setWorkspaceId(Long workspaceId) { this.workspaceId = workspaceId; }

    public String getWorkspaceName() { return workspaceName; }
    public void setWorkspaceName(String workspaceName) { this.workspaceName = workspaceName; }

    public DocumentStatus getCurrentStatus() { return currentStatus; }
    public void setCurrentStatus(DocumentStatus currentStatus) { this.currentStatus = currentStatus; }

    public String getStatus() {
        return currentStatus != null ? currentStatus.name() : "DRAFT";
    }

    public String getCreatedByUsername() { return createdByUsername; }
    public void setCreatedByUsername(String createdByUsername) { this.createdByUsername = createdByUsername; }

    public String getLastModifiedByUsername() { return lastModifiedByUsername; }
    public void setLastModifiedByUsername(String lastModifiedByUsername) { this.lastModifiedByUsername = lastModifiedByUsername; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String title;
        private Long workspaceId;
        private String workspaceName;
        private DocumentStatus currentStatus = DocumentStatus.DRAFT;
        private String createdByUsername;
        private String lastModifiedByUsername;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
        private String description;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder title(String title) { this.title = title; return this; }
        public Builder workspaceId(Long workspaceId) { this.workspaceId = workspaceId; return this; }
        public Builder workspaceName(String workspaceName) { this.workspaceName = workspaceName; return this; }
        public Builder currentStatus(DocumentStatus currentStatus) { this.currentStatus = currentStatus; return this; }
        public Builder currentStatus(String statusStr) {
            if (statusStr != null) {
                try {
                    this.currentStatus = DocumentStatus.valueOf(statusStr.toUpperCase());
                } catch (Exception ignored) {}
            }
            return this;
        }
        public Builder status(String statusStr) { return currentStatus(statusStr); }
        public Builder createdByUsername(String createdByUsername) { this.createdByUsername = createdByUsername; return this; }
        public Builder lastModifiedByUsername(String lastModifiedByUsername) { this.lastModifiedByUsername = lastModifiedByUsername; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public Builder updatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; return this; }
        public Builder description(String description) { this.description = description; return this; }

        public DocumentResponseDto build() {
            return new DocumentResponseDto(id, title, workspaceId, workspaceName, currentStatus, createdByUsername, lastModifiedByUsername, createdAt, updatedAt, description);
        }
    }
}