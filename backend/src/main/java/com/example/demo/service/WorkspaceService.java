package com.example.demo.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.dto.MemberInviteDto;
import com.example.demo.dto.WorkspaceRequestDto;
import com.example.demo.dto.WorkspaceResponseDto;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.Workspace;
import com.example.demo.entity.WorkspaceMember;
import com.example.demo.entity.WorkspaceStatus;
import com.example.demo.exception.ResourceNotFoundException;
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

    public List<Workspace> getAllWorkspaces()
    {
        return repo.findAll();
    }

    public List<WorkspaceResponseDto> getMyWorkspaces(String username)
    {
        return repo.findAllByUsername(username);
    }

    public WorkspaceResponseDto createWorkspace(WorkspaceRequestDto dto,String username) throws ResourceNotFoundException
    {
        SystemUser sys=systemUserRepository.findByUsername(username).orElseThrow(()->new ResourceNotFoundException("Username not found"));

        Workspace workspace=new Workspace();

        workspace.setDescription(dto.getDescription());
        workspace.setCapacityLimit(dto.getCapacityLimit());
        workspace.setName(dto.getName());
        workspace.setOwner(sys);
        workspace.setStatus(WorkspaceStatus.ACTIVE);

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
        res.setId(id);
        res.setName(workspace.getName());
        res.setStatus(workspace.getStatus());
        res.setOwnerUsername(workspace.getOwner().getUsername());

        return res;
        
    }

    public WorkspaceMember inviteMember(Long workspaceId,MemberInviteDto dto) throws ResourceNotFoundException
    {
        WorkspaceMember workspaceMember=workspaceMemberRepository.findById(workspaceId).orElseThrow(()->new ResourceNotFoundException("Id not found"));

        MemberInviteDto memberInviteDto=new MemberInviteDto();

        workspaceMember.setMemberRole(memberInviteDto.getMemberRole());
        workspaceMember.setId(workspaceId);

        return workspaceMember;

        
    }


    
    
}
