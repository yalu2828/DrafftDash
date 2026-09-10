// package com.example.demo.service;

// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import com.example.demo.dto.MemberInviteDto;
// import com.example.demo.dto.WorkspaceRequestDto;
// import com.example.demo.dto.WorkspaceResponseDto;
// import com.example.demo.dto.WorkspaceSummaryDto;
// import com.example.demo.entity.DocumentStatus;
// import com.example.demo.entity.MemberRole;
// import com.example.demo.entity.SystemUser;
// import com.example.demo.entity.UserRole;
// import com.example.demo.entity.Workspace;
// import com.example.demo.entity.WorkspaceMember;
// import com.example.demo.entity.WorkspaceStatus;
// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.repository.DocumentRepository;
// import com.example.demo.repository.SystemUserRepository;
// import com.example.demo.repository.WorkspaceMemberRepository;
// import com.example.demo.repository.WorkspaceRepository;

// @Service
// public class WorkspaceService {

//     @Autowired
//     private WorkspaceRepository repo;

//     @Autowired
//     private SystemUserRepository systemUserRepository;

//     @Autowired
//     private WorkspaceMemberRepository workspaceMemberRepository;

//     @Autowired
//     private DocumentRepository documentRepository;

//     // =========================================================
//     // GET ALL WORKSPACES
//     // Creator + Reviewer + Director + Guest (Read Only)
//     // =========================================================
//     public List<Workspace> getAllWorkspaces() {

//         List<Workspace> workspaces = repo.findAll();

//         // Hide archived workspaces from normal dashboard
//         workspaces.removeIf(workspace ->
//                 workspace.getStatus() == WorkspaceStatus.ARCHIVED);

//         return workspaces;
//     }

//     // =========================================================
//     // CREATE WORKSPACE
//     // PROJECT DIRECTOR ONLY
//     // =========================================================
//     public WorkspaceResponseDto createWorkspace(
//             WorkspaceRequestDto dto,
//             String username)
//             throws ResourceNotFoundException {

//         SystemUser sys = systemUserRepository.findByUsername(username)
//                 .orElseThrow(() ->
//                         new ResourceNotFoundException("Username not found"));

//         // RBAC validation
//         if (sys.getRole() != UserRole.PROJECT_DIRECTOR) {
//             throw new RuntimeException(
//                     "Only Project Director can create a workspace.");
//         }

//         Workspace workspace = new Workspace();

//         workspace.setName(dto.getName());
//         workspace.setDescription(dto.getDescription());
//         workspace.setCapacityLimit(dto.getCapacityLimit());
//         workspace.setOwner(sys);
//         workspace.setStatus(WorkspaceStatus.ACTIVE);

//         workspace = repo.save(workspace);

//         // Add owner as workspace creator
//         WorkspaceMember member = new WorkspaceMember();
//         member.setWorkspace(workspace);
//         member.setUser(sys);
//         member.setMemberRole(MemberRole.CREATOR);

//         workspaceMemberRepository.save(member);

//         WorkspaceResponseDto response = new WorkspaceResponseDto();
//         response.setId(workspace.getId());
//         response.setName(workspace.getName());
//         response.setDescription(workspace.getDescription());
//         response.setCapacityLimit(workspace.getCapacityLimit());
//         response.setStatus(workspace.getStatus());
//         response.setOwnerUsername(workspace.getOwner().getUsername());

//         return response;
//     }

//     // =========================================================
//     // GET WORKSPACE BY ID
//     // =========================================================
//     public WorkspaceResponseDto getById(Long id)
//             throws ResourceNotFoundException {

//         Workspace workspace = repo.findById(id)
//                 .orElseThrow(() ->
//                         new ResourceNotFoundException("Workspace not found"));

//         WorkspaceResponseDto response = new WorkspaceResponseDto();

//         response.setId(workspace.getId());
//         response.setName(workspace.getName());
//         response.setDescription(workspace.getDescription());
//         response.setCapacityLimit(workspace.getCapacityLimit());
//         response.setStatus(workspace.getStatus());
//         response.setOwnerUsername(workspace.getOwner().getUsername());

//         return response;
//     }

//     // =========================================================
//     // INVITE MEMBER TO WORKSPACE
//     // PROJECT DIRECTOR ONLY
//     // =========================================================
//     public WorkspaceMember inviteMember(
//             Long workspaceId,
//             MemberInviteDto dto)
//             throws ResourceNotFoundException {

//         Workspace workspace = repo.findById(workspaceId)
//                 .orElseThrow(() ->
//                         new ResourceNotFoundException("Workspace not found"));

//         if (workspace.getStatus() == WorkspaceStatus.ARCHIVED) {
//             throw new RuntimeException(
//                     "Cannot invite members to an archived workspace.");
//         }

//         SystemUser user = systemUserRepository.findById(dto.getUserId())
//                 .orElseThrow(() ->
//                         new ResourceNotFoundException("User not found"));

//         if (workspaceMemberRepository.existsByWorkspaceAndUser(workspace, user)) {
//             throw new RuntimeException("User is already a member of this workspace.");
//         }

//         WorkspaceMember member = new WorkspaceMember();
//         member.setWorkspace(workspace);
//         member.setUser(user);
//         member.setMemberRole(dto.getMemberRole());

//         return workspaceMemberRepository.save(member);
//     }

//     // =========================================================
//     // ARCHIVE WORKSPACE
//     // =========================================================
//     public void archiveWorkspace(Long workspaceId)
//             throws ResourceNotFoundException {

//         Workspace workspace = repo.findById(workspaceId)
//                 .orElseThrow(() ->
//                         new ResourceNotFoundException("Workspace not found"));

//         if (workspace.getStatus() == WorkspaceStatus.ARCHIVED) {
//             throw new RuntimeException("Workspace is already archived.");
//         }

//         workspace.setStatus(WorkspaceStatus.ARCHIVED);
//         repo.save(workspace);
//     }

//     // =========================================================
//     // WORKSPACE SUMMARY
//     // =========================================================
//     public WorkspaceSummaryDto getWorkspaceSummary(Long workspaceId)
//             throws ResourceNotFoundException {

//         Workspace workspace = repo.findById(workspaceId)
//                 .orElseThrow(() ->
//                         new ResourceNotFoundException("Workspace not found"));

//         WorkspaceSummaryDto summary = new WorkspaceSummaryDto();

//         summary.setWorkspaceId(workspace.getId());
//         summary.setName(workspace.getName());

//         summary.setMemberCount(
//                 workspaceMemberRepository.countByWorkspace(workspace));

//         summary.setTotalDocuments(
//                 (long) documentRepository.findByWorkspace(workspace).size());

//         summary.setDraftCount(
//                 (long) documentRepository
//                         .findByWorkspaceIdAndCurrentStatus(
//                                 workspaceId,
//                                 DocumentStatus.DRAFT)
//                         .size());

//         summary.setInReviewCount(
//                 (long) documentRepository
//                         .findByWorkspaceIdAndCurrentStatus(
//                                 workspaceId,
//                                 DocumentStatus.IN_REVIEW)
//                         .size());

//         summary.setApprovedCount(
//                 (long) documentRepository
//                         .findByWorkspaceIdAndCurrentStatus(
//                                 workspaceId,
//                                 DocumentStatus.APPROVED)
//                         .size());

//         summary.setRejectedCount(
//                 (long) documentRepository
//                         .findByWorkspaceIdAndCurrentStatus(
//                                 workspaceId,
//                                 DocumentStatus.REJECTED)
//                         .size());

//         summary.setArchivedCount(
//                 (long) documentRepository
//                         .findByWorkspaceIdAndCurrentStatus(
//                                 workspaceId,
//                                 DocumentStatus.ARCHIVED)
//                         .size());

//         return summary;
//     }
// }

package com.example.demo.service;

import com.example.demo.dto.MemberInviteDto;
import com.example.demo.dto.WorkspaceRequestDto;
import com.example.demo.dto.WorkspaceResponseDto;
import com.example.demo.entity.DocumentStatus;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.UserRole;
import com.example.demo.entity.Workspace;
import com.example.demo.exception.BadRequestException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.DocumentRepository;
import com.example.demo.repository.SystemUserRepository;
import com.example.demo.repository.WorkspaceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.entity.MemberRole;
import com.example.demo.entity.WorkspaceMember;
import com.example.demo.entity.WorkspaceStatus;
import com.example.demo.repository.WorkspaceMemberRepository;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class WorkspaceService {

    private final WorkspaceRepository workspaceRepository;
    private final SystemUserRepository userRepository;
    private final DocumentRepository documentRepository;
    private final WorkspaceMemberRepository workspaceMemberRepository;
    private final AuditService auditService;

    public WorkspaceService(WorkspaceRepository workspaceRepository,
                            SystemUserRepository userRepository,
                            DocumentRepository documentRepository,
                            WorkspaceMemberRepository workspaceMemberRepository,
                            AuditService auditService) {
        this.workspaceRepository = workspaceRepository;
        this.userRepository = userRepository;
        this.documentRepository = documentRepository;
        this.workspaceMemberRepository = workspaceMemberRepository;
        this.auditService = auditService;
    }

    @Transactional
    public WorkspaceResponseDto createWorkspace(WorkspaceRequestDto dto, String username) {
        SystemUser owner = userRepository.findByUsername(username).orElse(null);

        Workspace ws = Workspace.builder()
                .name(dto.getName())
                .description(dto.getDescription())
                .owner(owner)
                .capacityLimit(dto.getCapacityLimit() > 0 ? dto.getCapacityLimit() : 10)
                .status(WorkspaceStatus.ACTIVE)
                .build();

        ws = workspaceRepository.save(ws);

        if (owner != null) {
            workspaceMemberRepository.save(WorkspaceMember.builder()
                    .workspace(ws)
                    .user(owner)
                    .memberRole(MemberRole.DIRECTOR)
                    .joinedAt(java.time.LocalDateTime.now())
                    .build());
        }

        auditService.log(username, "WORKSPACE_CREATED", "Workspace", ws.getId(), "Created workspace " + ws.getName());
        return mapToDto(ws);
    }

    @Transactional
    public WorkspaceResponseDto updateWorkspace(Long id, WorkspaceRequestDto dto, String username) {
        Workspace ws = workspaceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with id: " + id));

        if (dto.getName() != null) ws.setName(dto.getName());
        if (dto.getDescription() != null) ws.setDescription(dto.getDescription());
        if (dto.getCapacityLimit() > 0) ws.setCapacityLimit(dto.getCapacityLimit());

        ws = workspaceRepository.save(ws);
        auditService.log(username, "WORKSPACE_UPDATED", "Workspace", ws.getId(), "Updated workspace " + ws.getName());
        return mapToDto(ws);
    }

    @Transactional(readOnly = true)
    public List<WorkspaceResponseDto> getAllWorkspaces() {
        return workspaceRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public WorkspaceResponseDto getWorkspaceById(Long id) {
        Workspace ws = workspaceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with id: " + id));
        return mapToDto(ws);
    }

    @Transactional
    public void inviteMember(Long workspaceId, MemberInviteDto dto, String currentUsername) {
        Workspace ws = workspaceRepository.findById(workspaceId)
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with id: " + idOrFallback(workspaceId)));

        SystemUser user = userRepository.findById(dto.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + dto.getUserId()));

        if (workspaceMemberRepository.existsByWorkspaceAndUser(ws, user)) {
            throw new BadRequestException("User is already a member of this workspace");
        }

        long currentMembers = workspaceMemberRepository.countByWorkspace(ws);
        if (currentMembers >= ws.getCapacityLimit()) {
            throw new BadRequestException("Workspace capacity limit reached (" + ws.getCapacityLimit() + ")");
        }

        MemberRole mRole = dto.getMemberRole() != null ? dto.getMemberRole() : MemberRole.CREATOR;
        workspaceMemberRepository.save(WorkspaceMember.builder()
                .workspace(ws)
                .user(user)
                .memberRole(mRole)
                .joinedAt(LocalDateTime.now())
                .build());

        user.setWorkspace(ws);
        if (mRole == MemberRole.DIRECTOR) {
            user.setRole(UserRole.PROJECT_DIRECTOR);
        } else if (mRole == MemberRole.REVIEWER) {
            user.setRole(UserRole.QUALITY_REVIEWER);
        } else if (mRole == MemberRole.OBSERVER) {
            user.setRole(UserRole.GUEST_OBSERVER);
        } else {
            user.setRole(UserRole.CONTENT_CREATOR);
        }
        userRepository.save(user);

        auditService.log(currentUsername, "MEMBER_ADDED", "Workspace", ws.getId(),
                "Added user @" + user.getUsername() + " to workspace " + ws.getName());
    }

    @Transactional
    public void archiveWorkspace(Long id, String currentUsername) {
        Workspace ws = workspaceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with id: " + id));
        ws.setStatus(WorkspaceStatus.ARCHIVED);
        workspaceRepository.save(ws);
        auditService.log(currentUsername, "WORKSPACE_ARCHIVED", "Workspace", id, "Archived workspace " + ws.getName());
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getWorkspaceSummary(Long workspaceId) {
        Workspace ws = workspaceRepository.findById(workspaceId)
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with id: " + workspaceId));

        var docs = documentRepository.findByWorkspaceId(workspaceId);

        long draftCount = docs.stream().filter(d -> d.getCurrentStatus() == DocumentStatus.DRAFT).count();
        long inReviewCount = docs.stream().filter(d -> d.getCurrentStatus() == DocumentStatus.IN_REVIEW).count();
        long approvedCount = docs.stream().filter(d -> d.getCurrentStatus() == DocumentStatus.APPROVED).count();

        long memberCount = workspaceMemberRepository.countByWorkspace(ws);
        int finalMemberCount = memberCount > 0 ? (int) memberCount : Math.max(1, ws.getUsers() != null ? ws.getUsers().size() : 0);

        Map<String, Object> summary = new HashMap<>();
        summary.put("workspaceId", workspaceId);
        summary.put("memberCount", finalMemberCount);
        summary.put("totalDocuments", docs.size());
        summary.put("draftCount", draftCount);
        summary.put("inReviewCount", inReviewCount);
        summary.put("approvedCount", approvedCount);
        return summary;
    }

    private Long idOrFallback(Long id) {
        return id != null ? id : 0L;
    }

    private WorkspaceResponseDto mapToDto(Workspace ws) {
        long memberCount = workspaceMemberRepository.countByWorkspace(ws);
        int finalMemberCount = memberCount > 0 ? (int) memberCount : Math.max(1, ws.getUsers() != null ? ws.getUsers().size() : 0);

        return WorkspaceResponseDto.builder()
                .id(ws.getId())
                .name(ws.getName())
                .description(ws.getDescription())
                .capacityLimit(ws.getCapacityLimit())
                .memberCount(finalMemberCount)
                .status(ws.getStatus())
                .createdAt(ws.getCreatedAt())
                .build();
    }
}