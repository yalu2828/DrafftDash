// package com.example.demo.service;

// import com.example.demo.dto.MemberInviteDto;
// import com.example.demo.dto.WorkspaceRequestDto;
// import com.example.demo.dto.WorkspaceResponseDto;
// import com.example.demo.dto.WorkspaceSummaryDto;
// import com.example.demo.entity.*;
// import com.example.demo.exception.BusinessValidationException;
// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.repository.*;
// import lombok.RequiredArgsConstructor;
// import org.springframework.stereotype.Service;
// import org.springframework.transaction.annotation.Transactional;

// import java.util.List;
// import java.util.stream.Collectors;

// @Service
// @RequiredArgsConstructor
// public class WorkspaceService {

//     private final WorkspaceRepository workspaceRepository;
//     private final WorkspaceMemberRepository memberRepository;
//     private final SystemUserRepository userRepository;
//     private final DocumentRepository documentRepository;
//     private final ReviewCycleRepository reviewCycleRepository;
//     private final AuditLogService auditLogService;

//     public List<WorkspaceResponseDto> getAllWorkspaces() {
//         return workspaceRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
//     }

//     public List<WorkspaceResponseDto> getMyWorkspaces(String username) {
//         SystemUser user = userRepository.findByUsername(username)
//                 .orElseThrow(() -> new ResourceNotFoundException("User not found"));
//         return memberRepository.findByUser(user).stream()
//                 .map(m -> mapToDto(m.getWorkspace()))
//                 .distinct()
//                 .collect(Collectors.toList());
//     }

//     public WorkspaceResponseDto getById(Long id) {
//         Workspace ws = workspaceRepository.findById(id)
//                 .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with id: " + id));
//         return mapToDto(ws);
//     }

//     @Transactional
//     public WorkspaceResponseDto createWorkspace(WorkspaceRequestDto dto, String username) {
//         SystemUser creator = userRepository.findByUsername(username)
//                 .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

//         Workspace ws = Workspace.builder()
//                 .name(dto.getName())
//                 .description(dto.getDescription())
//                 .capacityLimit(dto.getCapacityLimit() > 0 ? dto.getCapacityLimit() : 10)
//                 .owner(creator)
//                 .status(WorkspaceStatus.ACTIVE)
//                 .build();

//         ws = workspaceRepository.save(ws);

//         WorkspaceMember member = WorkspaceMember.builder()
//                 .workspace(ws)
//                 .user(creator)
//                 .memberRole(MemberRole.CREATOR)
//                 .build();
//         memberRepository.save(member);

//         auditLogService.recordAction(creator.getId(), AuditActionType.WORKSPACE_CREATED, "Workspace", ws.getId(),
//                 "Created workspace " + ws.getName());

//         return mapToDto(ws);
//     }

//     @Transactional
//     public WorkspaceMember inviteMember(Long workspaceId, MemberInviteDto dto) {
//         Workspace ws = workspaceRepository.findById(workspaceId)
//                 .orElseThrow(() -> new ResourceNotFoundException("Workspace not found: " + workspaceId));

//         if (ws.getStatus() != WorkspaceStatus.ACTIVE) {
//             throw new BusinessValidationException("Cannot invite members to an inactive workspace");
//         }

//         SystemUser targetUser = userRepository.findById(dto.getUserId())
//                 .orElseThrow(() -> new ResourceNotFoundException("Target user not found: " + dto.getUserId()));

//         if (memberRepository.existsByWorkspaceAndUser(ws, targetUser)) {
//             throw new BusinessValidationException("User is already a member of this workspace");
//         }

//         long currentCount = memberRepository.countByWorkspace(ws);
//         if (currentCount >= ws.getCapacityLimit()) {
//             throw new BusinessValidationException("Workspace has reached its maximum capacity limit of " + ws.getCapacityLimit());
//         }

//         WorkspaceMember newMember = WorkspaceMember.builder()
//                 .workspace(ws)
//                 .user(targetUser)
//                 .memberRole(dto.getMemberRole())
//                 .build();

//         return memberRepository.save(newMember);
//     }

//     @Transactional
//     public void archiveWorkspace(Long workspaceId) {
//         Workspace ws = workspaceRepository.findById(workspaceId)
//                 .orElseThrow(() -> new ResourceNotFoundException("Workspace not found: " + workspaceId));

//         List<Document> docs = documentRepository.findByWorkspace(ws);
//         for (Document d : docs) {
//             if (d.getCurrentStatus() == DocumentStatus.IN_REVIEW) {
//                 throw new BusinessValidationException("Cannot archive workspace while documents are under review");
//             }
//         }

//         ws.setStatus(WorkspaceStatus.ARCHIVED);
//         workspaceRepository.save(ws);

//         for (Document d : docs) {
//             if (d.getCurrentStatus() == DocumentStatus.DRAFT) {
//                 d.setCurrentStatus(DocumentStatus.ARCHIVED);
//                 documentRepository.save(d);
//             }
//         }
//     }

//     public WorkspaceSummaryDto getWorkspaceSummary(Long workspaceId) {
//         Workspace ws = workspaceRepository.findById(workspaceId)
//                 .orElseThrow(() -> new ResourceNotFoundException("Workspace not found: " + workspaceId));

//         List<Document> docs = documentRepository.findByWorkspace(ws);
//         long memberCount = memberRepository.countByWorkspace(ws);

//         long drafts = docs.stream().filter(d -> d.getCurrentStatus() == DocumentStatus.DRAFT).count();
//         long inReview = docs.stream().filter(d -> d.getCurrentStatus() == DocumentStatus.IN_REVIEW).count();
//         long approved = docs.stream().filter(d -> d.getCurrentStatus() == DocumentStatus.APPROVED).count();
//         long rejected = docs.stream().filter(d -> d.getCurrentStatus() == DocumentStatus.REJECTED).count();
//         long archived = docs.stream().filter(d -> d.getCurrentStatus() == DocumentStatus.ARCHIVED).count();

//         return WorkspaceSummaryDto.builder()
//                 .workspaceId(ws.getId())
//                 .name(ws.getName())
//                 .memberCount(memberCount)
//                 .totalDocuments(docs.size())
//                 .draftCount(drafts)
//                 .inReviewCount(inReview)
//                 .approvedCount(approved)
//                 .rejectedCount(rejected)
//                 .archivedCount(archived)
//                 .build();
//     }

//     private WorkspaceResponseDto mapToDto(Workspace ws) {
//         return WorkspaceResponseDto.builder()
//                 .id(ws.getId())
//                 .name(ws.getName())
//                 .description(ws.getDescription())
//                 .capacityLimit(ws.getCapacityLimit())
//                 .status(ws.getStatus())
//                 .ownerUsername(ws.getOwner() != null ? ws.getOwner().getUsername() : null)
//                 .createdAt(ws.getCreatedAt())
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

        // Observers and members retrieve workspaces linked via workspace_members
        List<WorkspaceMember> memberships = memberRepository.findByUser(user);
        if (memberships.isEmpty()) {
            // Fallback to all active workspaces if memberships are not specifically configured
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

        Workspace ws = Workspace.builder()
                .name(dto.getName())
                .description(dto.getDescription())
                .capacityLimit(dto.getCapacityLimit() > 0 ? dto.getCapacityLimit() : 10)
                .owner(creator)
                .status(WorkspaceStatus.ACTIVE)
                .build();

        ws = workspaceRepository.save(ws);

        WorkspaceMember member = WorkspaceMember.builder()
                .workspace(ws)
                .user(creator)
                .memberRole(MemberRole.CREATOR)
                .build();
        memberRepository.save(member);

        auditLogService.recordAction(creator.getId(), AuditActionType.WORKSPACE_CREATED, "Workspace", ws.getId(),
                "Created workspace " + ws.getName());

        return mapToDto(ws);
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