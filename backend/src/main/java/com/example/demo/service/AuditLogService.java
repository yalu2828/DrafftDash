// package com.example.demo.service;

// import com.example.demo.dto.AuditLogResponseDto;
// import com.example.demo.entity.AuditActionType;
// import com.example.demo.entity.AuditLog;
// import com.example.demo.entity.SystemUser;
// import com.example.demo.repository.AuditLogRepository;
// import com.example.demo.repository.SystemUserRepository;
// import lombok.RequiredArgsConstructor;
// import lombok.extern.slf4j.Slf4j;
// import org.springframework.stereotype.Service;

// import java.util.List;
// import java.util.stream.Collectors;

// @Slf4j
// @Service
// @RequiredArgsConstructor
// public class AuditLogService {

//     private final AuditLogRepository auditLogRepository;
//     private final SystemUserRepository userRepository;

//     public void recordAction(Long actorId, AuditActionType actionType, String targetEntity, Long targetId, String description) {
//         try {
//             SystemUser actor = actorId != null ? userRepository.findById(actorId).orElse(null) : null;
//             if (actor == null) {
//                 log.warn("Unable to log audit action: actor ID not found");
//                 return;
//             }
//             AuditLog audit = AuditLog.builder()
//                     .actor(actor)
//                     .actionType(actionType)
//                     .targetEntity(targetEntity)
//                     .targetId(targetId)
//                     .description(description)
//                     .build();
//             auditLogRepository.save(audit);
//         } catch (Exception ex) {
//             log.error("Failed to record audit log: {}", ex.getMessage());
//         }
//     }

//     public List<AuditLogResponseDto> getAuditTrailForDocument(Long docId) {
//         return auditLogRepository.findByTargetEntityAndTargetIdOrderByPerformedAtDesc("Document", docId)
//                 .stream().map(this::mapToDto).collect(Collectors.toList());
//     }

//     public List<AuditLogResponseDto> getRecentPlatformActivity() {
//         return auditLogRepository.findTop50ByOrderByPerformedAtDesc()
//                 .stream().map(this::mapToDto).collect(Collectors.toList());
//     }

//     private AuditLogResponseDto mapToDto(AuditLog log) {
//         return AuditLogResponseDto.builder()
//                 .id(log.getId())
//                 .actorUsername(log.getActor() != null ? log.getActor().getUsername() : "SYSTEM")
//                 .actionType(log.getActionType())
//                 .targetEntity(log.getTargetEntity())
//                 .targetId(log.getTargetId())
//                 .description(log.getDescription())
//                 .performedAt(log.getPerformedAt())
//                 .build();
//     }
// }

package com.example.demo.service;

import com.example.demo.dto.MemberInviteDto;
import com.example.demo.dto.WorkspaceRequestDto;
import com.example.demo.dto.WorkspaceResponseDto;
import com.example.demo.dto.WorkspaceSummaryDto;
import com.example.demo.entity.*;
import com.example.demo.exception.BusinessValidationException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WorkspaceService {

    private final WorkspaceRepository workspaceRepository;
    private final WorkspaceMemberRepository memberRepository;
    private final SystemUserRepository userRepository;
    private final DocumentRepository documentRepository;
    private final ReviewCycleRepository reviewCycleRepository;
    private final AuditLogService auditLogService;

    public List<WorkspaceResponseDto> getAllWorkspaces() {
        return workspaceRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public List<WorkspaceResponseDto> getMyWorkspaces(String username) {
        SystemUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        List<WorkspaceMember> memberships = memberRepository.findByUser(user);
        if (memberships.isEmpty()) {
            return workspaceRepository.findAllActive().stream().map(this::mapToDto).collect(Collectors.toList());
        }

        return memberships.stream()
                .map(WorkspaceMember::getWorkspace)
                .filter(ws -> ws.getStatus() == WorkspaceStatus.ACTIVE)
                .distinct()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public WorkspaceResponseDto getById(Long id) {
        Workspace ws = workspaceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with id: " + id));
        return mapToDto(ws);
    }

    @Transactional
    public WorkspaceResponseDto createWorkspace(WorkspaceRequestDto dto, String username) {
        SystemUser creator = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        Workspace initialWorkspace = Workspace.builder()
                .name(dto.getName())
                .description(dto.getDescription())
                .capacityLimit(dto.getCapacityLimit() > 0 ? dto.getCapacityLimit() : 10)
                .owner(creator)
                .status(WorkspaceStatus.ACTIVE)
                .build();

        // Final variable enables usage inside lambda expressions below
        final Workspace savedWorkspace = workspaceRepository.save(initialWorkspace);

        // Enroll the owner as CREATOR member
        memberRepository.save(WorkspaceMember.builder()
                .workspace(savedWorkspace)
                .user(creator)
                .memberRole(MemberRole.CREATOR)
                .build());

        // Enroll platform content creator so workspace is shared
        userRepository.findByUsername("creator").ifPresent(c -> {
            if (!c.getId().equals(creator.getId())) {
                memberRepository.save(WorkspaceMember.builder()
                        .workspace(savedWorkspace)
                        .user(c)
                        .memberRole(MemberRole.CREATOR)
                        .build());
            }
        });

        auditLogService.recordAction(creator.getId(), AuditActionType.WORKSPACE_CREATED, "Workspace", savedWorkspace.getId(),
                "Created workspace " + savedWorkspace.getName());

        return mapToDto(savedWorkspace);
    }

    @Transactional
    public WorkspaceMember inviteMember(Long workspaceId, MemberInviteDto dto) {
        Workspace ws = workspaceRepository.findById(workspaceId)
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found: " + workspaceId));

        if (ws.getStatus() != WorkspaceStatus.ACTIVE) {
            throw new BusinessValidationException("Cannot invite members to an inactive workspace");
        }

        SystemUser targetUser = userRepository.findById(dto.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("Target user not found: " + dto.getUserId()));

        if (memberRepository.existsByWorkspaceAndUser(ws, targetUser)) {
            throw new BusinessValidationException("User is already a member of this workspace");
        }

        long currentCount = memberRepository.countByWorkspace(ws);
        if (currentCount >= ws.getCapacityLimit()) {
            throw new BusinessValidationException("Workspace has reached its maximum capacity limit of " + ws.getCapacityLimit());
        }

        WorkspaceMember newMember = WorkspaceMember.builder()
                .workspace(ws)
                .user(targetUser)
                .memberRole(dto.getMemberRole())
                .build();

        return memberRepository.save(newMember);
    }

    @Transactional
    public void archiveWorkspace(Long workspaceId) {
        Workspace ws = workspaceRepository.findById(workspaceId)
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found: " + workspaceId));

        List<Document> docs = documentRepository.findByWorkspace(ws);
        for (Document d : docs) {
            if (d.getCurrentStatus() == DocumentStatus.IN_REVIEW) {
                throw new BusinessValidationException("Cannot archive workspace while documents are under review");
            }
        }

        ws.setStatus(WorkspaceStatus.ARCHIVED);
        workspaceRepository.save(ws);

        for (Document d : docs) {
            if (d.getCurrentStatus() == DocumentStatus.DRAFT) {
                d.setCurrentStatus(DocumentStatus.ARCHIVED);
                documentRepository.save(d);
            }
        }
    }

    public WorkspaceSummaryDto getWorkspaceSummary(Long workspaceId) {
        Workspace ws = workspaceRepository.findById(workspaceId)
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found: " + workspaceId));

        List<Document> docs = documentRepository.findByWorkspace(ws);
        long memberCount = memberRepository.countByWorkspace(ws);

        long drafts = docs.stream().filter(d -> d.getCurrentStatus() == DocumentStatus.DRAFT).count();
        long inReview = docs.stream().filter(d -> d.getCurrentStatus() == DocumentStatus.IN_REVIEW).count();
        long approved = docs.stream().filter(d -> d.getCurrentStatus() == DocumentStatus.APPROVED).count();
        long rejected = docs.stream().filter(d -> d.getCurrentStatus() == DocumentStatus.REJECTED).count();
        long archived = docs.stream().filter(d -> d.getCurrentStatus() == DocumentStatus.ARCHIVED).count();

        return WorkspaceSummaryDto.builder()
                .workspaceId(ws.getId())
                .name(ws.getName())
                .memberCount(memberCount)
                .totalDocuments(docs.size())
                .draftCount(drafts)
                .inReviewCount(inReview)
                .approvedCount(approved)
                .rejectedCount(rejected)
                .archivedCount(archived)
                .build();
    }

    private WorkspaceResponseDto mapToDto(Workspace ws) {
        return WorkspaceResponseDto.builder()
                .id(ws.getId())
                .name(ws.getName())
                .description(ws.getDescription())
                .capacityLimit(ws.getCapacityLimit())
                .status(ws.getStatus())
                .ownerUsername(ws.getOwner() != null ? ws.getOwner().getUsername() : null)
                .createdAt(ws.getCreatedAt())
                .build();
    }
}