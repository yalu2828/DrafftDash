// // package com.example.demo.controller;

// // import java.util.ArrayList;
// // import java.util.List;

// // import org.springframework.beans.factory.annotation.Autowired;
// // import org.springframework.http.ResponseEntity;
// // import org.springframework.security.access.prepost.PreAuthorize;
// // import org.springframework.security.core.Authentication;
// // import org.springframework.web.bind.annotation.*;

// // import com.example.demo.dto.MemberInviteDto;
// // import com.example.demo.dto.WorkspaceRequestDto;
// // import com.example.demo.dto.WorkspaceResponseDto;
// // import com.example.demo.dto.WorkspaceSummaryDto;
// // import com.example.demo.entity.Workspace;
// // import com.example.demo.entity.WorkspaceMember;
// // import com.example.demo.exception.ResourceNotFoundException;
// // import com.example.demo.service.WorkspaceService;

// // @RestController
// // @RequestMapping("/api/workspaces")
// // public class WorkspaceController {

// //     @Autowired
// //     private WorkspaceService ser;

// //     // =========================================================
// //     // View all workspaces
// //     // Roles: Guest, Creator, Reviewer, Director
// //     // =========================================================
// //     @GetMapping
// //     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
// //     public ResponseEntity<List<WorkspaceResponseDto>> getAllWorkspaces() {

// //         List<Workspace> workspaces = ser.getAllWorkspaces();
// //         List<WorkspaceResponseDto> responseDtos = new ArrayList<>();

// //         for (Workspace workspace : workspaces) {
// //             WorkspaceResponseDto dto = new WorkspaceResponseDto();

// //             dto.setId(workspace.getId());
// //             dto.setName(workspace.getName());
// //             dto.setOwnerUsername(workspace.getOwner().getUsername());
// //             dto.setStatus(workspace.getStatus());
// //             dto.setCapacityLimit(workspace.getCapacityLimit());
// //             dto.setDescription(workspace.getDescription());

// //             responseDtos.add(dto);
// //         }

// //         return ResponseEntity.ok(responseDtos);
// //     }

// //     // =========================================================
// //     // View workspace by ID
// //     // Roles: Guest, Creator, Reviewer, Director
// //     // =========================================================
// //     @GetMapping("/{id}")
// //     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
// //     public ResponseEntity<WorkspaceResponseDto> getById(@PathVariable Long id)
// //             throws ResourceNotFoundException {

// //         WorkspaceResponseDto dto = ser.getById(id);
// //         return ResponseEntity.ok(dto);
// //     }

// //     // =========================================================
// //     // Workspace summary
// //     // Roles: Guest, Creator, Reviewer, Director
// //     // =========================================================
// //     @GetMapping("/{id}/summary")
// //     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
// //     public ResponseEntity<WorkspaceSummaryDto> getWorkspaceSummary(@PathVariable Long id)
// //             throws ResourceNotFoundException {

// //         WorkspaceSummaryDto dto = ser.getWorkspaceSummary(id);
// //         return ResponseEntity.ok(dto);
// //     }

// //     // =========================================================
// //     // Create Workspace
// //     // Role: PROJECT DIRECTOR ONLY
// //     // =========================================================
// //     @PostMapping
// //     @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
// //     public ResponseEntity<WorkspaceResponseDto> createWorkspace(
// //             @RequestBody WorkspaceRequestDto workspaceRequestDto,
// //             Authentication authentication)
// //             throws ResourceNotFoundException {

// //         WorkspaceResponseDto dto =
// //                 ser.createWorkspace(workspaceRequestDto, authentication.getName());

// //         return ResponseEntity.status(201).body(dto);
// //     }

// //     // =========================================================
// //     // Invite Member to Workspace
// //     // Role: PROJECT DIRECTOR ONLY
// //     // =========================================================
// //     @PostMapping("/{id}/members")
// //     @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
// //     public ResponseEntity<WorkspaceMember> inviteMember(
// //             @PathVariable Long id,
// //             @RequestBody MemberInviteDto member)
// //             throws ResourceNotFoundException {

// //         WorkspaceMember workspace =
// //                 ser.inviteMember(id, member);

// //         return ResponseEntity.status(201).body(workspace);
// //     }

// //     // =========================================================
// //     // Archive Workspace
// //     // Role: PROJECT DIRECTOR ONLY
// //     // =========================================================
// //     @DeleteMapping("/{id}/archive")
// //     @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
// //     public ResponseEntity<Void> archiveWorkspace(@PathVariable Long id)
// //             throws ResourceNotFoundException {

// //         ser.archiveWorkspace(id);

// //         return ResponseEntity.noContent().build();
// //     }
// // }

// package com.example.demo.controller;

// import java.util.ArrayList;
// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.security.core.Authentication;
// import org.springframework.web.bind.annotation.*;

// import com.example.demo.dto.MemberInviteDto;
// import com.example.demo.dto.WorkspaceRequestDto;
// import com.example.demo.dto.WorkspaceResponseDto;
// import com.example.demo.dto.WorkspaceSummaryDto;
// import com.example.demo.entity.Workspace;
// import com.example.demo.entity.WorkspaceMember;
// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.service.WorkspaceService;

// @RestController
// @RequestMapping("/api/workspaces")
// public class WorkspaceController {

//     @Autowired
//     private WorkspaceService ser;

//     // =========================================================
//     // VIEW ALL WORKSPACES
//     // Guest + Creator + Reviewer + Director
//     // =========================================================
//     @GetMapping
//     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
//     public ResponseEntity<List<WorkspaceResponseDto>> getAllWorkspaces() {

//         List<Workspace> workspaces = ser.getAllWorkspaces();
//         List<WorkspaceResponseDto> responseDtos = new ArrayList<>();

//         for (Workspace workspace : workspaces) {

//             WorkspaceResponseDto dto = new WorkspaceResponseDto();

//             dto.setId(workspace.getId());
//             dto.setName(workspace.getName());
//             dto.setOwnerUsername(workspace.getOwner().getUsername());
//             dto.setStatus(workspace.getStatus());
//             dto.setCapacityLimit(workspace.getCapacityLimit());
//             dto.setDescription(workspace.getDescription());

//             responseDtos.add(dto);
//         }

//         return ResponseEntity.ok(responseDtos);
//     }

//     // =========================================================
//     // VIEW WORKSPACE BY ID
//     // Guest + Creator + Reviewer + Director
//     // =========================================================
//     @GetMapping("/{id}")
//     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
//     public ResponseEntity<WorkspaceResponseDto> getById(@PathVariable Long id)
//             throws ResourceNotFoundException {

//         return ResponseEntity.ok(ser.getById(id));
//     }

//     // =========================================================
//     // WORKSPACE SUMMARY
//     // Guest + Creator + Reviewer + Director
//     // =========================================================
//     @GetMapping("/{id}/summary")
//     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
//     public ResponseEntity<WorkspaceSummaryDto> getWorkspaceSummary(@PathVariable Long id)
//             throws ResourceNotFoundException {

//         return ResponseEntity.ok(ser.getWorkspaceSummary(id));
//     }

//     // =========================================================
//     // CREATE WORKSPACE
//     // PROJECT DIRECTOR ONLY
//     // =========================================================
//     @PostMapping
//     @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
//     public ResponseEntity<WorkspaceResponseDto> createWorkspace(
//             @RequestBody WorkspaceRequestDto workspaceRequestDto,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         WorkspaceResponseDto dto =
//                 ser.createWorkspace(workspaceRequestDto, authentication.getName());

//         return ResponseEntity.status(201).body(dto);
//     }

//     // =========================================================
//     // INVITE MEMBER
//     // PROJECT DIRECTOR ONLY
//     // =========================================================
//     @PostMapping("/{id}/members")
//     @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
//     public ResponseEntity<WorkspaceMember> inviteMember(
//             @PathVariable Long id,
//             @RequestBody MemberInviteDto member)
//             throws ResourceNotFoundException {

//         WorkspaceMember workspace =
//                 ser.inviteMember(id, member);

//         return ResponseEntity.status(201).body(workspace);
//     }

//     // =========================================================
//     // ARCHIVE WORKSPACE
//     // PROJECT DIRECTOR ONLY
//     // Uses your existing WorkspaceService.archiveWorkspace(Long id)
//     // =========================================================
//     @DeleteMapping("/{id}/archive")
//     @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
//     public ResponseEntity<String> archiveWorkspace(@PathVariable Long id)
//             throws ResourceNotFoundException {

//         ser.archiveWorkspace(id);

//         return 
// ResponseEntity.ok("Workspace archived successfully.");
//     }
// }

package com.example.demo.controller;

import com.example.demo.dto.MemberInviteDto;
import com.example.demo.dto.WorkspaceRequestDto;
import com.example.demo.dto.WorkspaceResponseDto;
import com.example.demo.service.WorkspaceService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/workspaces")
public class WorkspaceController {

    private final WorkspaceService workspaceService;

    public WorkspaceController(WorkspaceService workspaceService) {
        this.workspaceService = workspaceService;
    }

    @GetMapping
    public ResponseEntity<List<WorkspaceResponseDto>> getAll() {
        return ResponseEntity.ok(workspaceService.getAllWorkspaces());
    }

    @GetMapping("/{id}")
    public ResponseEntity<WorkspaceResponseDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(workspaceService.getWorkspaceById(id));
    }

    @GetMapping("/{id}/summary")
    public ResponseEntity<Map<String, Object>> getSummary(@PathVariable Long id) {
        return ResponseEntity.ok(workspaceService.getWorkspaceSummary(id));
    }

    @PostMapping
    @PreAuthorize("hasAuthority('PROJECT_DIRECTOR')")
    public ResponseEntity<WorkspaceResponseDto> create(@Valid @RequestBody WorkspaceRequestDto dto,
                                                       Authentication authentication) {
        String username = authentication != null ? authentication.getName() : "director";
        return ResponseEntity.status(HttpStatus.CREATED).body(workspaceService.createWorkspace(dto, username));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('PROJECT_DIRECTOR')")
    public ResponseEntity<WorkspaceResponseDto> update(@PathVariable Long id,
                                                       @Valid @RequestBody WorkspaceRequestDto dto,
                                                       Authentication authentication) {
        String username = authentication != null ? authentication.getName() : "director";
        return ResponseEntity.ok(workspaceService.updateWorkspace(id, dto, username));
    }

    @PostMapping("/{id}/members")
    @PreAuthorize("hasAuthority('PROJECT_DIRECTOR')")
    public ResponseEntity<Void> inviteMember(@PathVariable Long id,
                                             @Valid @RequestBody MemberInviteDto dto,
                                             Authentication authentication) {
        String username = authentication != null ? authentication.getName() : "director";
        workspaceService.inviteMember(id, dto, username);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/invite")
    @PreAuthorize("hasAuthority('PROJECT_DIRECTOR')")
    public ResponseEntity<Void> inviteMemberDirect(@RequestParam Long workspaceId,
                                                   @Valid @RequestBody MemberInviteDto dto,
                                                   Authentication authentication) {
        String username = authentication != null ? authentication.getName() : "director";
        workspaceService.inviteMember(workspaceId, dto, username);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{id}/archive")
    @PreAuthorize("hasAuthority('PROJECT_DIRECTOR')")
    public ResponseEntity<Void> archive(@PathVariable Long id, Authentication authentication) {
        String username = authentication != null ? authentication.getName() : "director";
        workspaceService.archiveWorkspace(id, username);
        return ResponseEntity.noContent().build();
    }
}