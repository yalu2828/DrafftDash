package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.dto.MemberInviteDto;
import com.example.demo.dto.WorkspaceRequestDto;
import com.example.demo.dto.WorkspaceResponseDto;
import com.example.demo.dto.WorkspaceSummaryDto;
import com.example.demo.entity.DocumentStatus;
import com.example.demo.entity.MemberRole;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.UserRole;
import com.example.demo.entity.Workspace;
import com.example.demo.entity.WorkspaceMember;
import com.example.demo.entity.WorkspaceStatus;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.DocumentRepository;
import com.example.demo.repository.SystemUserRepository;
import com.example.demo.repository.WorkspaceMemberRepository;
import com.example.demo.repository.WorkspaceRepository;

@Service
public class WorkspaceService {

    @Autowired
    private WorkspaceRepository repo;

    @Autowired
    private SystemUserRepository systemUserRepository;

    @Autowired
    private WorkspaceMemberRepository workspaceMemberRepository;

    @Autowired
    private DocumentRepository documentRepository;

    // =========================================================
    // GET ALL WORKSPACES
    // Creator + Reviewer + Director + Guest (Read Only)
    // =========================================================
    public List<Workspace> getAllWorkspaces() {

        List<Workspace> workspaces = repo.findAll();

        // Hide archived workspaces from normal dashboard
        workspaces.removeIf(workspace ->
                workspace.getStatus() == WorkspaceStatus.ARCHIVED);

        return workspaces;
    }

    // =========================================================
    // CREATE WORKSPACE
    // PROJECT DIRECTOR ONLY
    // =========================================================
    public WorkspaceResponseDto createWorkspace(
            WorkspaceRequestDto dto,
            String username)
            throws ResourceNotFoundException {

        SystemUser sys = systemUserRepository.findByUsername(username)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Username not found"));

        // RBAC validation
        if (sys.getRole() != UserRole.PROJECT_DIRECTOR) {
            throw new RuntimeException(
                    "Only Project Director can create a workspace.");
        }

        Workspace workspace = new Workspace();

        workspace.setName(dto.getName());
        workspace.setDescription(dto.getDescription());
        workspace.setCapacityLimit(dto.getCapacityLimit());
        workspace.setOwner(sys);
        workspace.setStatus(WorkspaceStatus.ACTIVE);

        workspace = repo.save(workspace);

        // Add owner as workspace creator
        WorkspaceMember member = new WorkspaceMember();
        member.setWorkspace(workspace);
        member.setUser(sys);
        member.setMemberRole(MemberRole.CREATOR);

        workspaceMemberRepository.save(member);

        WorkspaceResponseDto response = new WorkspaceResponseDto();
        response.setId(workspace.getId());
        response.setName(workspace.getName());
        response.setDescription(workspace.getDescription());
        response.setCapacityLimit(workspace.getCapacityLimit());
        response.setStatus(workspace.getStatus());
        response.setOwnerUsername(workspace.getOwner().getUsername());

        return response;
    }

    // =========================================================
    // GET WORKSPACE BY ID
    // =========================================================
    public WorkspaceResponseDto getById(Long id)
            throws ResourceNotFoundException {

        Workspace workspace = repo.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Workspace not found"));

        WorkspaceResponseDto response = new WorkspaceResponseDto();

        response.setId(workspace.getId());
        response.setName(workspace.getName());
        response.setDescription(workspace.getDescription());
        response.setCapacityLimit(workspace.getCapacityLimit());
        response.setStatus(workspace.getStatus());
        response.setOwnerUsername(workspace.getOwner().getUsername());

        return response;
    }

    // =========================================================
    // INVITE MEMBER TO WORKSPACE
    // PROJECT DIRECTOR ONLY
    // =========================================================
    public WorkspaceMember inviteMember(
            Long workspaceId,
            MemberInviteDto dto)
            throws ResourceNotFoundException {

        Workspace workspace = repo.findById(workspaceId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Workspace not found"));

        if (workspace.getStatus() == WorkspaceStatus.ARCHIVED) {
            throw new RuntimeException(
                    "Cannot invite members to an archived workspace.");
        }

        SystemUser user = systemUserRepository.findById(dto.getUserId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        if (workspaceMemberRepository.existsByWorkspaceAndUser(workspace, user)) {
            throw new RuntimeException("User is already a member of this workspace.");
        }

        WorkspaceMember member = new WorkspaceMember();
        member.setWorkspace(workspace);
        member.setUser(user);
        member.setMemberRole(dto.getMemberRole());

        return workspaceMemberRepository.save(member);
    }

    // =========================================================
    // ARCHIVE WORKSPACE
    // =========================================================
    public void archiveWorkspace(Long workspaceId)
            throws ResourceNotFoundException {

        Workspace workspace = repo.findById(workspaceId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Workspace not found"));

        if (workspace.getStatus() == WorkspaceStatus.ARCHIVED) {
            throw new RuntimeException("Workspace is already archived.");
        }

        workspace.setStatus(WorkspaceStatus.ARCHIVED);
        repo.save(workspace);
    }

    // =========================================================
    // WORKSPACE SUMMARY
    // =========================================================
    public WorkspaceSummaryDto getWorkspaceSummary(Long workspaceId)
            throws ResourceNotFoundException {

        Workspace workspace = repo.findById(workspaceId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Workspace not found"));

        WorkspaceSummaryDto summary = new WorkspaceSummaryDto();

        summary.setWorkspaceId(workspace.getId());
        summary.setName(workspace.getName());

        summary.setMemberCount(
                workspaceMemberRepository.countByWorkspace(workspace));

        summary.setTotalDocuments(
                (long) documentRepository.findByWorkspace(workspace).size());

        summary.setDraftCount(
                (long) documentRepository
                        .findByWorkspaceIdAndCurrentStatus(
                                workspaceId,
                                DocumentStatus.DRAFT)
                        .size());

        summary.setInReviewCount(
                (long) documentRepository
                        .findByWorkspaceIdAndCurrentStatus(
                                workspaceId,
                                DocumentStatus.IN_REVIEW)
                        .size());

        summary.setApprovedCount(
                (long) documentRepository
                        .findByWorkspaceIdAndCurrentStatus(
                                workspaceId,
                                DocumentStatus.APPROVED)
                        .size());

        summary.setRejectedCount(
                (long) documentRepository
                        .findByWorkspaceIdAndCurrentStatus(
                                workspaceId,
                                DocumentStatus.REJECTED)
                        .size());

        summary.setArchivedCount(
                (long) documentRepository
                        .findByWorkspaceIdAndCurrentStatus(
                                workspaceId,
                                DocumentStatus.ARCHIVED)
                        .size());

        return summary;
    }
}