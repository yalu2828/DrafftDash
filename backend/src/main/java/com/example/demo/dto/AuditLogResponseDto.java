// package com.example.demo.dto;

// import java.time.LocalDateTime;

// import com.example.demo.entity.AuditActionType;

// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.Getter;
// import lombok.NoArgsConstructor;
// import lombok.Setter;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// // @Getter
// // @Setter
// public class AuditLogResponseDto {
//     private Long id;
//     private String actorUsername;
//     private AuditActionType actionType;
//     private String targetEntity;
//     private Long targetId;
//     private String description;
//     private LocalDateTime performedAt;
    
// }
package com.example.demo.dto;

import com.example.demo.entity.AuditActionType;
import java.time.LocalDateTime;

public class AuditLogResponseDto {
    private Long id;
    private String actorUsername;
    private AuditActionType actionType;
    private String targetEntity;
    private Long targetId;
    private String description;
    private LocalDateTime performedAt;

    public AuditLogResponseDto() {}

    public AuditLogResponseDto(Long id, String actorUsername, AuditActionType actionType, String targetEntity, Long targetId, String description, LocalDateTime performedAt) {
        this.id = id;
        this.actorUsername = actorUsername;
        this.actionType = actionType;
        this.targetEntity = targetEntity;
        this.targetId = targetId;
        this.description = description;
        this.performedAt = performedAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getActorUsername() { return actorUsername; }
    public void setActorUsername(String actorUsername) { this.actorUsername = actorUsername; }

    public String getUsername() { return actorUsername; }
    public void setUsername(String username) { this.actorUsername = username; }

    public AuditActionType getActionType() { return actionType; }
    public void setActionType(AuditActionType actionType) { this.actionType = actionType; }

    public String getAction() { return actionType != null ? actionType.name() : null; }

    public String getTargetEntity() { return targetEntity; }
    public void setTargetEntity(String targetEntity) { this.targetEntity = targetEntity; }

    public String getEntityName() { return targetEntity; }
    public void setEntityName(String entityName) { this.targetEntity = entityName; }

    public Long getTargetId() { return targetId; }
    public void setTargetId(Long targetId) { this.targetId = targetId; }

    public Long getEntityId() { return targetId; }
    public void setEntityId(Long entityId) { this.targetId = entityId; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDateTime getPerformedAt() { return performedAt; }
    public void setPerformedAt(LocalDateTime performedAt) { this.performedAt = performedAt; }

    public LocalDateTime getTimestamp() { return performedAt; }
    public void setTimestamp(LocalDateTime timestamp) { this.performedAt = timestamp; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String actorUsername;
        private AuditActionType actionType;
        private String targetEntity;
        private Long targetId;
        private String description;
        private LocalDateTime performedAt;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder actorUsername(String actorUsername) { this.actorUsername = actorUsername; return this; }
        public Builder username(String username) { this.actorUsername = username; return this; }
        public Builder actionType(AuditActionType actionType) { this.actionType = actionType; return this; }
        public Builder actionType(String actionTypeStr) {
            if (actionTypeStr != null) {
                try {
                    this.actionType = AuditActionType.valueOf(actionTypeStr.toUpperCase());
                } catch (Exception ignored) {}
            }
            return this;
        }
        public Builder action(String actionStr) { return actionType(actionStr); }
        public Builder targetEntity(String targetEntity) { this.targetEntity = targetEntity; return this; }
        public Builder entityName(String entityName) { this.targetEntity = entityName; return this; }
        public Builder targetId(Long targetId) { this.targetId = targetId; return this; }
        public Builder entityId(Long entityId) { this.targetId = entityId; return this; }
        public Builder description(String description) { this.description = description; return this; }
        public Builder performedAt(LocalDateTime performedAt) { this.performedAt = performedAt; return this; }
        public Builder timestamp(LocalDateTime timestamp) { this.performedAt = timestamp; return this; }

        public AuditLogResponseDto build() {
            return new AuditLogResponseDto(id, actorUsername, actionType, targetEntity, targetId, description, performedAt);
        }
    }
}