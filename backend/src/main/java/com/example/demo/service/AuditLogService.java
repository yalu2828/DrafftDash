// package com.example.demo.service;

// import java.util.ArrayList;
// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import com.example.demo.dto.AuditLogResponseDto;
// import com.example.demo.entity.AuditActionType;
// import com.example.demo.entity.AuditLog;
// import com.example.demo.entity.SystemUser;
// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.repository.AuditLogRepository;
// import com.example.demo.repository.SystemUserRepository;

// @Service
// public class AuditLogService {

//     @Autowired
//     private AuditLogRepository auditLogRepository;

//     @Autowired
//     private SystemUserRepository systemUserRepository;

//     // =========================================================
//     // RECORD AUDIT ACTION
//     // Used internally by Document, Review, Workspace services.
//     // =========================================================
//     public void recordAction(
//             Long actorId,
//             AuditActionType actionType,
//             String targetEntity,
//             Long targetId,
//             String description)
//             throws ResourceNotFoundException {

//         SystemUser actor = systemUserRepository.findById(actorId)
//                 .orElseThrow(() ->
//                         new ResourceNotFoundException("Actor not found"));

//         AuditLog auditLog = new AuditLog();

//         auditLog.setActor(actor);
//         auditLog.setActionType(actionType);
//         auditLog.setTargetEntity(targetEntity);
//         auditLog.setTargetId(targetId);
//         auditLog.setDescription(description);

//         auditLogRepository.save(auditLog);
//     }

//     // =========================================================
//     // GET AUDIT HISTORY OF A DOCUMENT
//     // Guest + Creator + Reviewer + Director
//     // =========================================================
//     public List<AuditLogResponseDto> getAuditTrailForDocument(Long docId) {

//         List<AuditLog> logs =
//                 auditLogRepository.findByTargetEntityAndTargetIdOrderByPerformedAtDesc(
//                         "DOCUMENT",
//                         docId);

//         List<AuditLogResponseDto> dtos = new ArrayList<>();

//         for (AuditLog log : logs) {

//             AuditLogResponseDto dto = new AuditLogResponseDto();

//             dto.setId(log.getId());
//             dto.setActionType(log.getActionType());

//             if (log.getActor() != null) {
//                 dto.setActorUsername(
//     log.getActor() != null ? log.getActor().getUsername() : "SYSTEM"
// );
//             } else {
//                 dto.setActorUsername("SYSTEM");
//             }

//             dto.setDescription(log.getDescription());
//             dto.setPerformedAt(log.getPerformedAt());
//             dto.setTargetEntity(log.getTargetEntity());
//             dto.setTargetId(log.getTargetId());

//             dtos.add(dto);
//         }

//         return dtos;
//     }

//     // =========================================================
//     // RECENT PLATFORM ACTIVITY
//     // Project Director Dashboard
//     // =========================================================
//     public List<AuditLogResponseDto> getRecentPlatformActivity() {

//         List<AuditLog> logs =
//                 auditLogRepository.findTop50ByOrderByPerformedAtDesc();

//         List<AuditLogResponseDto> dtos = new ArrayList<>();

//         for (AuditLog log : logs) {

//             AuditLogResponseDto dto = new AuditLogResponseDto();

//             dto.setId(log.getId());
//             dto.setActionType(log.getActionType());

//             if (log.getActor() != null) {
//                 dto.setActorUsername(
//     log.getActor() != null ? log.getActor().getUsername() : "SYSTEM"
// );
//             } else {
//                 dto.setActorUsername("SYSTEM");
//             }

//             dto.setDescription(log.getDescription());
//             dto.setPerformedAt(log.getPerformedAt());
//             dto.setTargetEntity(log.getTargetEntity());
//             dto.setTargetId(log.getTargetId());

//             dtos.add(dto);
//         }

//         return dtos;
//     }
// }

package com.example.demo.service;

import com.example.demo.dto.AuditLogResponseDto;
import com.example.demo.entity.AuditActionType;
import com.example.demo.entity.AuditLog;
import com.example.demo.entity.SystemUser;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.SystemUserRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuditLogService {

    private final AuditService auditService;

    private final SystemUserRepository systemUserRepository;

public AuditLogService(AuditService auditService,
                       SystemUserRepository systemUserRepository) {
    this.auditService = auditService;
    this.systemUserRepository = systemUserRepository;
}   

    // public void recordAction(Long actorId, AuditActionType actionType, String targetEntity, Long targetId, String description) {
    //     try {
    //         auditService.log(actorId != null ? String.valueOf(actorId) : "system",
    //                 actionType != null ? actionType.name() : "ACTION",
    //                 targetEntity, targetId, description);
    //     } catch (Exception ignored) {
    //         // Catches and logs all exceptions to ensure database audit failures never abort active transactions
    //     }
    // }

    public void recordAction(Long actorId,
                         AuditActionType actionType,
                         String targetEntity,
                         Long targetId,
                         String description) {

    SystemUser actor = systemUserRepository.findById(actorId)
            .orElseThrow(() -> new ResourceNotFoundException("Actor not found"));

    AuditLog auditLog = new AuditLog();

    auditLog.setActor(actor);
    auditLog.setActionType(actionType);
    auditLog.setTargetEntity(targetEntity);
    auditLog.setTargetId(targetId);
    auditLog.setDescription(description);

    auditLogRepository.save(auditLog);
}

//     public void recordAction(Long actorId,
//                          AuditActionType actionType,
//                          String targetEntity,
//                          Long targetId,
//                          String description) {

//     String username = "SYSTEM";

//     if (actorId != null) {
//         username = systemUserRepository.findById(actorId)
//                 .map(SystemUser::getUsername)
//                 .orElse("SYSTEM");
//     }

//     auditService.log(
//             username,
//             actionType.name(),
//             targetEntity,
//             targetId,
//             description
//     );
// }
    public List<AuditLogResponseDto> getAuditTrailForDocument(Long docId) {
        return auditService.getAuditTrailForDocument(docId);
    }

    public List<AuditLogResponseDto> getRecentPlatformActivity() {
        return auditService.getRecentPlatformActivity();
    }
}