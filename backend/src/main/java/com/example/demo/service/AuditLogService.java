package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.repository.AuditLogRepository;
import com.example.demo.repository.SystemUserRepository;
import com.example.demo.dto.AuditLogResponseDto;
import com.example.demo.entity.AuditActionType;
import com.example.demo.entity.AuditLog;
import com.example.demo.entity.SystemUser;
import com.example.demo.exception.ResourceNotFoundException;;

@Service
public class AuditLogService {

    @Autowired
    AuditLogRepository auditLogRepository;

    @Autowired
    SystemUserRepository systemUserRepository;

    // public void recordAction(Long actorId,AuditActionType actionType,String targetEntity,Long targetId,String description) throws ResourceNotFoundException
    // {
    //    SystemUser actor=systemUserRepository.findById(actorId)
    //         .orElseThrow(() -> new RuntimeException("Actor not found"));


    //     AuditLog a=new AuditLog();
    //     a.setActionType(actionType);
    //     a.setId(actorId);
    //     a.setTargetEntity(targetEntity);
    //     a.setTargetId(targetId);
    //     a.setDescription(description);

    //     auditLogRepository.save(a);
    // }


    public void recordAction(Long actorId,
                             AuditActionType actionType,
                             String targetEntity,
                             Long targetId,
                             String description)
            throws ResourceNotFoundException {
    
        SystemUser actor = systemUserRepository.findById(actorId)
                .orElseThrow(() -> new ResourceNotFoundException("Actor not found"));
    
        AuditLog auditLog = new AuditLog();
    
        auditLog.setActor(actor);          // ✅ Correct
        auditLog.setActionType(actionType);
        auditLog.setTargetEntity(targetEntity);
        auditLog.setTargetId(targetId);
        auditLog.setDescription(description);
    
        auditLogRepository.save(auditLog);
    }

    public List<AuditLogResponseDto> getAuditTrailForDocument(Long docId)
    {
        List<AuditLog> logs=auditLogRepository.findByTargetEntityAndTargetIdOrderByPerformedAtDesc("DOCUMENT", docId);

        List<AuditLogResponseDto> dtos=new ArrayList<>();

        for (AuditLog log:logs)
        {
            AuditLogResponseDto dto=new AuditLogResponseDto();

            dto.setId(log.getId());
            dto.setActionType(log.getActionType());
            dto.setActorUsername(log.getActor().getUsername());
            dto.setDescription(log.getDescription());
            dto.setPerformedAt(log.getPerformedAt());
            dto.setTargetEntity(log.getTargetEntity());
            dto.setTargetId(log.getTargetId());

            dtos.add(dto);
        }

        return dtos;
    }

    public List<AuditLogResponseDto> getRecentPlatformActivity()
    {
         List<AuditLog> logs=auditLogRepository.findTop50ByOrderByPerformedAtDesc();

        List<AuditLogResponseDto> dtos=new ArrayList<>();

        for (AuditLog log:logs)
        {
            AuditLogResponseDto dto=new AuditLogResponseDto();

            dto.setId(log.getId());
            dto.setActionType(log.getActionType());
            dto.setActorUsername(log.getActor().getUsername());
            dto.setDescription(log.getDescription());
            dto.setPerformedAt(log.getPerformedAt());
            dto.setTargetEntity(log.getTargetEntity());
            dto.setTargetId(log.getTargetId());

            dtos.add(dto);
        }

        return dtos;
    }

    
    
}
