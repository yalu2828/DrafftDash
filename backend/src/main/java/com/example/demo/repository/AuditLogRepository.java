package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.dto.AuditLogResponseDto;
import com.example.demo.entity.AuditActionType;
import com.example.demo.entity.AuditLog;
import com.example.demo.entity.SystemUser;

@Repository
public interface AuditLogRepository extends JpaRepository<AuditLog,Long> {
    List<AuditLog> findByTargetEntityAndTargetIdOrderByPerformedAtDesc(String targetEntity,Long targetId);
    List<AuditLogResponseDto> findTop50ByOrderByPerformedAtDesc();
    List<AuditLog> findByActor(SystemUser actor);
    List<AuditLog> findByActionTypeOrderByPerformedAtDesc(AuditActionType actionType);
    List<AuditLogResponseDto> findAllById(Long docId);

    
} 
