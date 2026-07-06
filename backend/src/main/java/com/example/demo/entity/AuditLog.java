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
    
    

    
    
}
