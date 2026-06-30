package com.example.demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "audit_logs")
public class AuditLog {
    @Id
    private Long id;
    @Enumerated(EnumType.STRING)
    private AuditActionType actionType;
    private String targetEntity;
    private Long targetId;
    private String description;
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public AuditActionType getActionType() {
        return actionType;
    }
    public void setActionType(AuditActionType actionType) {
        this.actionType = actionType;
    }
    public String getTargetEntity() {
        return targetEntity;
    }
    public void setTargetEntity(String targetEntity) {
        this.targetEntity = targetEntity;
    }
    public Long getTargetId() {
        return targetId;
    }
    public void setTargetId(Long targetId) {
        this.targetId = targetId;
    }
    public String getDescription() {
        return description;
    }
    public void setDescription(String description) {
        this.description = description;
    }
    public AuditLog() {
    }
    public AuditLog(Long id, AuditActionType actionType, String targetEntity, Long targetId, String description) {
        this.id = id;
        this.actionType = actionType;
        this.targetEntity = targetEntity;
        this.targetId = targetId;
        this.description = description;
    }

    
    
}
