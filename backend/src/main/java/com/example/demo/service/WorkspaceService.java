package com.example.demo.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.dto.MemberInviteDto;
import com.example.demo.dto.WorkspaceRequestDto;
import com.example.demo.dto.WorkspaceResponseDto;
import com.example.demo.dto.WorkspaceSummaryDto;
import com.example.demo.entity.DocumentStatus;
import com.example.demo.entity.MemberRole;
import com.example.demo.entity.SystemUser;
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
    WorkspaceRepository repo;

    @Autowired
    SystemUserRepository systemUserRepository;

    @Autowired
    WorkspaceMemberRepository workspaceMemberRepository; 

    @Autowired
    DocumentRepository documentRepository;

    public List<Workspace> getAllWorkspaces()
    {
        return repo.findAll();
    }

    // public List<WorkspaceResponseDto> getMyWorkspaces(String username)
    // {
    //     return repo.findAllByUsername(username);
    // }

    public WorkspaceResponseDto createWorkspace(WorkspaceRequestDto dto,String username) throws ResourceNotFoundException
    {
        SystemUser sys=systemUserRepository.findByUsername(username).orElseThrow(()->new ResourceNotFoundException("Username not found"));

        Workspace workspace=new Workspace();

        workspace.setDescription(dto.getDescription());
        workspace.setCapacityLimit(dto.getCapacityLimit());
        workspace.setName(dto.getName());
        workspace.setOwner(sys);
        workspace.setStatus(WorkspaceStatus.ACTIVE);

        workspace=repo.save(workspace);
        
        WorkspaceMember member = new WorkspaceMember();

        member.setWorkspace(workspace);
        member.setUser(sys);
        member.setMemberRole(MemberRole.CREATOR);
        
        workspaceMemberRepository.save(member);

        WorkspaceResponseDto res=new WorkspaceResponseDto();

        res.setCapacityLimit(workspace.getCapacityLimit());
        res.setDescription(workspace.getDescription());
        res.setId(workspace.getId());
        res.setName(workspace.getName());
        res.setStatus(workspace.getStatus());
        res.setOwnerUsername(workspace.getOwner().getUsername());


        return res;

    }


    public WorkspaceResponseDto getById(Long id) throws ResourceNotFoundException
    {
        Workspace workspace=repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Id not Found"));

        WorkspaceResponseDto res=new WorkspaceResponseDto();

        res.setCapacityLimit(workspace.getCapacityLimit());
        res.setDescription(workspace.getDescription());
        res.setId(workspace.getId());
        res.setName(workspace.getName());
        res.setStatus(workspace.getStatus());
        res.setOwnerUsername(workspace.getOwner().getUsername());

        return res;
        
    }

    public WorkspaceMember inviteMember(Long workspaceId,MemberInviteDto dto) throws ResourceNotFoundException
    {
       Workspace workspace=repo.findById(workspaceId).orElseThrow(()->new ResourceNotFoundException("Id not found"));

       SystemUser user=systemUserRepository.findById(dto.getUserId()).orElseThrow(()->new ResourceNotFoundException("User not found"));

       if(workspaceMemberRepository.existsByWorkspaceAndUser(workspace, user))
       {
         throw new RuntimeException("User already exists");
       }
       
       WorkspaceMember member=new WorkspaceMember();

       member.setUser(user);
       member.setMemberRole(dto.getMemberRole());
       member.setWorkspace(workspace);

       workspaceMemberRepository.save(member);

       return member;

    }

    public void archiveWorkspace(Long workspaceId) throws ResourceNotFoundException
    {
        Workspace workspace=repo.findById(workspaceId).orElseThrow(()->new ResourceNotFoundException("Id not found"));
        
        if(workspace.getStatus()==WorkspaceStatus.ACTIVE)
        {
            workspace.setStatus(WorkspaceStatus.ARCHIVED);
            repo.save(workspace);
        }
    }

    public WorkspaceSummaryDto getWorkspaceSummary(Long workspaceId) throws ResourceNotFoundException
    {
       Workspace workspace=repo.findById(workspaceId).orElseThrow(()->new ResourceNotFoundException("Id not found"));

       WorkspaceSummaryDto workspaceSummaryDto=new WorkspaceSummaryDto();

       workspaceSummaryDto.setWorkspaceId(workspace.getId());
       workspaceSummaryDto.setName(workspace.getName());
       workspaceSummaryDto.setMemberCount(workspaceMemberRepository.countByWorkspace(workspace));
       workspaceSummaryDto.setTotalDocuments((long) documentRepository.findByWorkspace(workspace).size());
       workspaceSummaryDto.setApprovedCount((long) documentRepository.findByWorkspaceIdAndCurrentStatus(workspaceId,DocumentStatus.APPROVED).size());
       workspaceSummaryDto.setArchivedCount((long)documentRepository.findByWorkspaceIdAndCurrentStatus(workspaceId, DocumentStatus.ARCHIVED).size());
       workspaceSummaryDto.setDraftCount((long)documentRepository.findByWorkspaceIdAndCurrentStatus(workspaceId, DocumentStatus.DRAFT).size());
       workspaceSummaryDto.setInReviewCount((long)documentRepository.findByWorkspaceIdAndCurrentStatus(workspaceId,DocumentStatus.IN_REVIEW).size());
       workspaceSummaryDto.setRejectedCount((long)documentRepository.findByWorkspaceIdAndCurrentStatus(workspaceId, DocumentStatus.REJECTED).size());
       

       return workspaceSummaryDto;
       
    }


    
    
}
