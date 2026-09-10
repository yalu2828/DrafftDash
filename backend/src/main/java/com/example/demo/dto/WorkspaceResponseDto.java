// package com.example.demo.dto;

// import java.time.LocalDateTime;

// import com.example.demo.entity.WorkspaceStatus;

// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.NoArgsConstructor;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// public class WorkspaceResponseDto {
//     private Long id;
//     private String name;
//     private String description;
//     private int capacityLimit;
//     private WorkspaceStatus status;
//     private String ownerUsername;
//     private LocalDateTime createdAt;
    
// }

package com.example.demo.dto;

import com.example.demo.entity.WorkspaceStatus;
import java.time.LocalDateTime;

public class WorkspaceResponseDto {
    private Long id;
    private String name;
    private String description;
    private int capacityLimit;
    private WorkspaceStatus status;
    private String ownerUsername;
    private LocalDateTime createdAt;
    private int memberCount;

    public WorkspaceResponseDto() {}

    public WorkspaceResponseDto(Long id, String name, String description, int capacityLimit, WorkspaceStatus status, String ownerUsername, LocalDateTime createdAt, int memberCount) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.capacityLimit = capacityLimit;
        this.status = status;
        this.ownerUsername = ownerUsername;
        this.createdAt = createdAt;
        this.memberCount = memberCount;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public int getCapacityLimit() { return capacityLimit; }
    public void setCapacityLimit(int capacityLimit) { this.capacityLimit = capacityLimit; }

    public WorkspaceStatus getStatus() { return status; }
    public void setStatus(WorkspaceStatus status) { this.status = status; }

    public String getOwnerUsername() { return ownerUsername; }
    public void setOwnerUsername(String ownerUsername) { this.ownerUsername = ownerUsername; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public int getMemberCount() { return memberCount; }
    public void setMemberCount(int memberCount) { this.memberCount = memberCount; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String name;
        private String description;
        private int capacityLimit = 10;
        private WorkspaceStatus status = WorkspaceStatus.ACTIVE;
        private String ownerUsername;
        private LocalDateTime createdAt;
        private int memberCount;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder name(String name) { this.name = name; return this; }
        public Builder description(String description) { this.description = description; return this; }
        public Builder capacityLimit(int capacityLimit) { this.capacityLimit = capacityLimit; return this; }
        public Builder status(WorkspaceStatus status) { this.status = status; return this; }
        public Builder status(String statusStr) {
            if (statusStr != null) {
                try {
                    this.status = WorkspaceStatus.valueOf(statusStr.toUpperCase());
                } catch (Exception ignored) {}
            }
            return this;
        }
        public Builder ownerUsername(String ownerUsername) { this.ownerUsername = ownerUsername; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public Builder memberCount(int memberCount) { this.memberCount = memberCount; return this; }

        public WorkspaceResponseDto build() {
            return new WorkspaceResponseDto(id, name, description, capacityLimit, status, ownerUsername, createdAt, memberCount);
        }
    }
}