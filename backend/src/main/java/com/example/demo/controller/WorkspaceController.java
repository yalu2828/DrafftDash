package com.example.demo.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.MemberInviteDto;
import com.example.demo.dto.WorkspaceRequestDto;
import com.example.demo.dto.WorkspaceResponseDto;
import com.example.demo.dto.WorkspaceSummaryDto;
import com.example.demo.entity.Workspace;
import com.example.demo.entity.WorkspaceMember;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.service.WorkspaceService;

@RestController
@RequestMapping("/api/workspaces")
public class WorkspaceController {

    @Autowired
    WorkspaceService ser;

    @GetMapping
    public ResponseEntity<List<WorkspaceResponseDto>> getAllWorkspaces()
    {
        List<Workspace> workspaces=ser.getAllWorkspaces();

        List<WorkspaceResponseDto> responseDtos=new ArrayList<>();

        for(Workspace workspace:workspaces)
        {
            WorkspaceResponseDto workspaceResponseDto=new WorkspaceResponseDto();

            workspaceResponseDto.setId(workspace.getId());
            workspaceResponseDto.setName(workspace.getName());
            workspaceResponseDto.setOwnerUsername(workspace.getOwner().getUsername());
            workspaceResponseDto.setStatus(workspace.getStatus());
            workspaceResponseDto.setCapacityLimit(workspace.getCapacityLimit());
            workspaceResponseDto.setDescription(workspace.getDescription());

            responseDtos.add(workspaceResponseDto);
        }
   
        return ResponseEntity.ok(responseDtos);


    }

    @GetMapping("/{id}")
    public ResponseEntity<WorkspaceResponseDto> getById(@PathVariable Long id) throws ResourceNotFoundException
    {
        WorkspaceResponseDto workspaceResponseDto=ser.getById(id);
        
        return ResponseEntity.ok(workspaceResponseDto);
    }

    @GetMapping("/{id}/summary")
    public ResponseEntity<WorkspaceSummaryDto> getWorkspaceSummary(@PathVariable Long id) throws ResourceNotFoundException
    {
        WorkspaceSummaryDto workspaceSummaryDto=ser.getWorkspaceSummary(id);

        return ResponseEntity.ok(workspaceSummaryDto);
    }

    @PostMapping()
    public WorkspaceResponseDto createWorkspace(@RequestBody WorkspaceRequestDto workspaceRequestDto,Authentication authentication) throws ResourceNotFoundException
    {
        WorkspaceResponseDto workspaceResponseDto=ser.createWorkspace(workspaceRequestDto, authentication.getName());
        return  workspaceResponseDto;
    }

    @PostMapping("/{id}/members")
    @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
    public ResponseEntity<WorkspaceMember> inviteMember(@PathVariable Long id,@RequestBody MemberInviteDto member) throws ResourceNotFoundException
    {
        WorkspaceMember workspace=ser.inviteMember(id, member);

        return ResponseEntity.status(201).body(workspace);
    }

    @DeleteMapping("/{id}/archive")
    public ResponseEntity<Void> archiveWorkspace(@PathVariable Long id) throws ResourceNotFoundException
    {
        ser.archiveWorkspace(id);
        return ResponseEntity.noContent().build();
    }
    
}
