package com.example.demo.controller;

import com.example.demo.dto.MemberInviteDto;
import com.example.demo.dto.WorkspaceRequestDto;
import com.example.demo.dto.WorkspaceResponseDto;
import com.example.demo.dto.WorkspaceSummaryDto;
import com.example.demo.entity.WorkspaceMember;
import com.example.demo.service.WorkspaceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/workspaces")
@RequiredArgsConstructor
public class WorkspaceController {

    private final WorkspaceService workspaceService;

    @GetMapping
    public ResponseEntity<List<WorkspaceResponseDto>> getAll(Authentication authentication) {
        boolean isDirector = authentication != null && authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_PROJECT_DIRECTOR"));
        if (isDirector) {
            return ResponseEntity.ok(workspaceService.getAllWorkspaces());
        }
        return ResponseEntity.ok(workspaceService.getMyWorkspaces(authentication.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<WorkspaceResponseDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(workspaceService.getById(id));
    }

    @GetMapping("/{id}/summary")
    @PreAuthorize("hasAnyRole('PROJECT_DIRECTOR', 'CONTENT_CREATOR')")
    public ResponseEntity<WorkspaceSummaryDto> getSummary(@PathVariable Long id) {
        return ResponseEntity.ok(workspaceService.getWorkspaceSummary(id));
    }

    @PostMapping
    @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
    public ResponseEntity<WorkspaceResponseDto> create(@Valid @RequestBody WorkspaceRequestDto dto, Authentication authentication) {
        return ResponseEntity.status(HttpStatus.CREATED).body(workspaceService.createWorkspace(dto, authentication.getName()));
    }

    @PostMapping("/{id}/members")
    @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
    public ResponseEntity<WorkspaceMember> inviteMember(@PathVariable Long id, @Valid @RequestBody MemberInviteDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(workspaceService.inviteMember(id, dto));
    }

    @DeleteMapping("/{id}/archive")
    @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
    public ResponseEntity<Void> archiveWorkspace(@PathVariable Long id) {
        workspaceService.archiveWorkspace(id);
        return ResponseEntity.noContent().build();
    }
}