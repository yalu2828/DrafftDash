package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.repository.AuditLogRepository;
import com.example.demo.repository.SystemUserRepository;
import com.example.demo.dto.AuditLogResponseDto;
import com.example.demo.entity.AuditActionType;
import com.example.demo.entity.AuditLog;
import com.example.demo.entity.SystemUser;;

@Service
public class AuditLogService {

    @Autowired
    AuditLogRepository auditLogRepository;

    @Autowired
    SystemUserRepository systemUserRepository;

    public void recordAction(Long actorId,AuditActionType actionType,String targetEntity,Long targetId,String description)
    {
       SystemUser actor=systemUserRepository.findById(actorId)
            .orElseThrow(() -> new RuntimeException("Actor not found"));


        AuditLog a=new AuditLog();
        a.setActionType(actionType);
        a.setId(actorId);
        a.setTargetEntity(targetEntity);
        a.setTargetId(targetId);
        a.setDescription(description);

        auditLogRepository.save(a);
    }

    public List<AuditLogResponseDto> getAuditTrailForDocument(Long docId)
    {
        return repo.findAllById(docId);
    }

    public List<AuditLogResponseDto> getRecentPlatformActivity()
    {
        return repo.findTop50ByOrderByPerformedAtDesc();
    }

    
    
}
