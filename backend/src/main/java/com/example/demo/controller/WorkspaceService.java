// package com.example.demo.controller;

// import com.example.demo.dto.MemberInviteDto;
// import com.example.demo.dto.WorkspaceRequestDto;
// import com.example.demo.dto.WorkspaceResponseDto;
// import com.example.demo.dto.WorkspaceSummaryDto;
// import com.example.demo.entity.WorkspaceMember;
// import com.example.demo.service.WorkspaceService;
// import jakarta.validation.Valid;
// import lombok.RequiredArgsConstructor;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.security.core.Authentication;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;

// @RestController
// @RequestMapping("/api/workspaces")
// @RequiredArgsConstructor
// public class WorkspaceController {

//     private final WorkspaceService workspaceService;

//     @GetMapping
//     public ResponseEntity<List<WorkspaceResponseDto>> getAll(Authentication authentication) {
//         boolean isDirector = authentication != null && authentication.getAuthorities().stream()
//                 .anyMatch(a -> a.getAuthority().equals("ROLE_PROJECT_DIRECTOR"));
//         if (isDirector) {
//             return ResponseEntity.ok(workspaceService.getAllWorkspaces());
//         }
//         return ResponseEntity.ok(workspaceService.getMyWorkspaces(authentication.getName()));
//     }

//     @GetMapping("/{id}")
//     public ResponseEntity<WorkspaceResponseDto> getById(@PathVariable Long id) {
//         return ResponseEntity.ok(workspaceService.getById(id));
//     }

//     @GetMapping("/{id}/summary")
//     @PreAuthorize("hasAnyRole('PROJECT_DIRECTOR', 'CONTENT_CREATOR')")
//     public ResponseEntity<WorkspaceSummaryDto> getSummary(@PathVariable Long id) {
//         return ResponseEntity.ok(workspaceService.getWorkspaceSummary(id));
//     }

//     @PostMapping
//     @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
//     public ResponseEntity<WorkspaceResponseDto> create(@Valid @RequestBody WorkspaceRequestDto dto, Authentication authentication) {
//         return ResponseEntity.status(HttpStatus.CREATED).body(workspaceService.createWorkspace(dto, authentication.getName()));
//     }

//     @PostMapping("/{id}/members")
//     @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
//     public ResponseEntity<WorkspaceMember> inviteMember(@PathVariable Long id, @Valid @RequestBody MemberInviteDto dto) {
//         return ResponseEntity.status(HttpStatus.CREATED).body(workspaceService.inviteMember(id, dto));
//     }

//     @DeleteMapping("/{id}/archive")
//     @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
//     public ResponseEntity<Void> archiveWorkspace(@PathVariable Long id) {
//         workspaceService.archiveWorkspace(id);
//         return ResponseEntity.noContent().build();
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

        Workspace ws = Workspace.builder()
                .name(dto.getName())
                .description(dto.getDescription())
                .capacityLimit(dto.getCapacityLimit() > 0 ? dto.getCapacityLimit() : 10)
                .owner(creator)
                .status(WorkspaceStatus.ACTIVE)
                .build();

        ws = workspaceRepository.save(ws);

        // Enroll the owner as CREATOR member
        memberRepository.save(WorkspaceMember.builder()
                .workspace(ws)
                .user(creator)
                .memberRole(MemberRole.CREATOR)
                .build());

        // Also enroll default platform content creator so the workspace is shared with creator
        userRepository.findByUsername("creator").ifPresent(c -> {
            if (!c.getId().equals(creator.getId())) {
                memberRepository.save(WorkspaceMember.builder()
                        .workspace(ws)
                        .user(c)
                        .memberRole(MemberRole.CREATOR)
                        .build());
            }
        });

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