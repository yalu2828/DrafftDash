// package com.example.demo.entity;

// import java.time.LocalDateTime;

// import org.hibernate.annotations.CreationTimestamp;

// import jakarta.annotation.Generated;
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
// @Table(name = "audit_logs")
// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// public class AuditLog {
//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;
//     @ManyToOne(fetch = FetchType.LAZY)
//     @JoinColumn(name = "actor_id",nullable = false)
//     private SystemUser actor;
//     @Enumerated(EnumType.STRING)
//     @Column(name = "action_type",nullable = false)
//     private AuditActionType actionType;
//     @Column(name = "target_entity",nullable = false,length = 100)
//     private String targetEntity;
//     @Column(name = "target_id",nullable = false)
//     private Long targetId;
//     @Column(columnDefinition = "TEXT")
//     private String description;
//     @CreationTimestamp
//     private LocalDateTime performedAt;
    

    
    
// }


package com.example.demo.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "audit_logs")
public class AuditLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "actor_id")
    private SystemUser actor;

    @Enumerated(EnumType.STRING)
    @Column(name = "action_type", nullable = false)
    private AuditActionType actionType = AuditActionType.DOCUMENT_CREATED;

    @Column(name = "target_entity", nullable = false, length = 100)
    private String targetEntity;

    @Column(name = "target_id", nullable = false)
    private Long targetId;

    @Column(columnDefinition = "TEXT")
    private String description;

    @CreationTimestamp
    @Column(name = "performed_at", updatable = false)
    private LocalDateTime performedAt;

    private String username;
    private String action;
    private String entityName;
    private Long entityId;
    private LocalDateTime timestamp;

    public AuditLog() {}

    public AuditLog(Long id, SystemUser actor, AuditActionType actionType, String targetEntity, Long targetId, String description, LocalDateTime performedAt) {
        this.id = id;
        this.actor = actor;
        this.actionType = actionType != null ? actionType : AuditActionType.DOCUMENT_CREATED;
        this.targetEntity = targetEntity;
        this.targetId = targetId;
        this.description = description;
        this.performedAt = performedAt;
        this.username = actor != null ? actor.getUsername() : "system";
        this.action = actionType != null ? actionType.name() : "ACTION";
        this.entityName = targetEntity;
        this.entityId = targetId;
        this.timestamp = performedAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public SystemUser getActor() { return actor; }
    public void setActor(SystemUser actor) {
        this.actor = actor;
        if (actor != null) {
            this.username = actor.getUsername();
        }
    }

    public AuditActionType getActionType() { return actionType; }
    public void setActionType(AuditActionType actionType) {
        this.actionType = actionType;
        if (actionType != null) {
            this.action = actionType.name();
        }
    }

    public String getTargetEntity() { return targetEntity; }
    public void setTargetEntity(String targetEntity) {
        this.targetEntity = targetEntity;
        this.entityName = targetEntity;
    }

    public Long getTargetId() { return targetId; }
    public void setTargetId(Long targetId) {
        this.targetId = targetId;
        this.entityId = targetId;
    }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDateTime getPerformedAt() { return performedAt; }
    public void setPerformedAt(LocalDateTime performedAt) {
        this.performedAt = performedAt;
        this.timestamp = performedAt;
    }

    // Backward-compatibility getters/setters
    public String getUsername() {
        if (actor != null) return actor.getUsername();
        return username;
    }
    public void setUsername(String username) { this.username = username; }

    public String getAction() {
        if (actionType != null) return actionType.name();
        return action;
    }
    public void setAction(String action) {
        this.action = action;
        if (action != null) {
            try {
                this.actionType = AuditActionType.valueOf(action);
            } catch (Exception ignored) {}
        }
    }

    public String getEntityName() { return targetEntity != null ? targetEntity : entityName; }
    public void setEntityName(String entityName) {
        this.entityName = entityName;
        this.targetEntity = entityName;
    }

    public Long getEntityId() { return targetId != null ? targetId : entityId; }
    public void setEntityId(Long entityId) {
        this.entityId = entityId;
        this.targetId = entityId;
    }

    public LocalDateTime getTimestamp() { return performedAt != null ? performedAt : timestamp; }
    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
        this.performedAt = timestamp;
    }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private SystemUser actor;
        private AuditActionType actionType = AuditActionType.DOCUMENT_CREATED;
        private String targetEntity;
        private Long targetId;
        private String description;
        private LocalDateTime performedAt;
        private String username;
        private String action;
        private String entityName;
        private Long entityId;
        private LocalDateTime timestamp;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder actor(SystemUser actor) { this.actor = actor; return this; }
        public Builder actionType(AuditActionType actionType) { this.actionType = actionType; return this; }
        public Builder targetEntity(String targetEntity) { this.targetEntity = targetEntity; return this; }
        public Builder targetId(Long targetId) { this.targetId = targetId; return this; }
        public Builder description(String description) { this.description = description; return this; }
        public Builder performedAt(LocalDateTime performedAt) { this.performedAt = performedAt; return this; }
        public Builder username(String username) { this.username = username; return this; }
        public Builder action(String action) {
            this.action = action;
            if (action != null) {
                try {
                    this.actionType = AuditActionType.valueOf(action);
                } catch (Exception ignored) {}
            }
            return this;
        }
        public Builder entityName(String entityName) {
            this.entityName = entityName;
            this.targetEntity = entityName;
            return this;
        }
        public Builder entityId(Long entityId) {
            this.entityId = entityId;
            this.targetId = entityId;
            return this;
        }
        public Builder timestamp(LocalDateTime timestamp) {
            this.timestamp = timestamp;
            this.performedAt = timestamp;
            return this;
        }

        public AuditLog build() {
            AuditLog log = new AuditLog(id, actor, actionType, targetEntity != null ? targetEntity : entityName, targetId != null ? targetId : entityId, description, performedAt != null ? performedAt : timestamp);
            if (username != null) log.setUsername(username);
            if (action != null) log.setAction(action);
            return log;
        }
    }
}