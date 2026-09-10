package com.example.demo.service;

import com.example.demo.dto.AuditLogResponseDto;
import com.example.demo.entity.AuditActionType;
import com.example.demo.entity.AuditLog;
import com.example.demo.entity.SystemUser;
import com.example.demo.repository.AuditLogRepository;
import com.example.demo.repository.SystemUserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuditService {

    private final AuditLogRepository auditLogRepository;
    private final SystemUserRepository userRepository;

    public void recordAction(Long actorId, AuditActionType actionType, String targetEntity, Long targetId, String description) {
        try {
            SystemUser actor = actorId != null ? userRepository.findById(actorId).orElse(null) : null;
            if (actor == null) {
                log.warn("Unable to log audit action: actor ID not found");
                return;
            }
            AuditLog audit = AuditLog.builder()
                    .actor(actor)
                    .actionType(actionType)
                    .targetEntity(targetEntity)
                    .targetId(targetId)
                    .description(description)
                    .build();
            auditLogRepository.save(audit);
        } catch (Exception ex) {
            log.error("Failed to record audit log: {}", ex.getMessage());
        }
    }

    public List<AuditLogResponseDto> getAuditTrailForDocument(Long docId) {
        return auditLogRepository.findByTargetEntityAndTargetIdOrderByPerformedAtDesc("Document", docId)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public List<AuditLogResponseDto> getRecentPlatformActivity() {
        return auditLogRepository.findTop50ByOrderByPerformedAtDesc()
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    private AuditLogResponseDto mapToDto(AuditLog logEntry) {
        return AuditLogResponseDto.builder()
                .id(logEntry.getId())
                .actorUsername(logEntry.getActor() != null ? logEntry.getActor().getUsername() : "SYSTEM")
                .actionType(logEntry.getActionType())
                .targetEntity(logEntry.getTargetEntity())
                .targetId(logEntry.getTargetId())
                .description(logEntry.getDescription())
                .performedAt(logEntry.getPerformedAt())
                .build();
    }
}