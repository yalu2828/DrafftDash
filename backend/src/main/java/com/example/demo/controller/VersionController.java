// package com.example.demo.controller;

// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.security.core.Authentication;
// import org.springframework.web.bind.annotation.*;

// import com.example.demo.dto.VersionCompareDto;
// import com.example.demo.dto.VersionRequestDto;
// import com.example.demo.dto.VersionResponseDto;
// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.service.VersionService;

// import jakarta.validation.Valid;

// @RestController
// @RequestMapping("/api/versions")
// public class VersionController {

//     @Autowired
//     private VersionService ser;

//     // =========================================================
//     // SAVE DRAFT VERSION
//     // CONTENT CREATOR ONLY
//     // =========================================================
//     @PostMapping
//     @PreAuthorize("hasRole('CONTENT_CREATOR')")
//     public ResponseEntity<VersionResponseDto> saveDraftVersion(
//             @RequestBody @Valid VersionRequestDto dto,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         VersionResponseDto response =
//                 ser.saveDraftVersion(dto, authentication.getName());

//         return ResponseEntity.status(201).body(response);
//     }

//     // =========================================================
//     // VERSION HISTORY OF A DOCUMENT
//     // Guest + Creator + Reviewer + Director
//     // =========================================================
//     @GetMapping("/document/{documentId}")
//     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
//     public ResponseEntity<List<VersionResponseDto>> getVersionHistory(
//             @PathVariable Long documentId)
//             throws ResourceNotFoundException {

//         List<VersionResponseDto> versions =
//                 ser.getVersionHistory(documentId);

//         return ResponseEntity.ok(versions);
//     }

//     // =========================================================
//     // COMPARE TWO VERSIONS
//     // IMPORTANT: This endpoint MUST stay before /{versionId}
//     // Guest + Creator + Reviewer + Director
//     // Frontend URL:
//     // GET /api/versions/compare?documentId=1&versionA=1&versionB=2
//     // =========================================================
//     @GetMapping("/compare")
//     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
//     public ResponseEntity<VersionCompareDto> compareVersions(
//             @RequestParam Long documentId,
//             @RequestParam Integer versionA,
//             @RequestParam Integer versionB)
//             throws ResourceNotFoundException {

//         VersionCompareDto comparison =
//                 ser.compareVersions(documentId, versionA, versionB);

//         return ResponseEntity.ok(comparison);
//     }

//     // =========================================================
//     // VIEW SINGLE VERSION / PREVIEW CONTENT
//     // Guest + Creator + Reviewer + Director
//     // =========================================================
//     @GetMapping("/{versionId}")
//     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
//     public ResponseEntity<VersionResponseDto> getVersionById(
//             @PathVariable Long versionId)
//             throws ResourceNotFoundException {

//         VersionResponseDto version =
//                 ser.getVersionById(versionId);

//         return ResponseEntity.ok(version);
//     }
// }

package com.example.demo.controller;

import com.example.demo.dto.VersionRequestDto;
import com.example.demo.dto.VersionResponseDto;
import com.example.demo.service.VersionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/versions")
public class VersionController {

    private final VersionService versionService;

    public VersionController(VersionService versionService) {
        this.versionService = versionService;
    }

    @PostMapping
    @PreAuthorize("hasAuthority('CONTENT_CREATOR') or hasAuthority('PROJECT_DIRECTOR')")
    public ResponseEntity<VersionResponseDto> saveVersion(@Valid @RequestBody VersionRequestDto dto,
                                                          Authentication authentication) {
        String username = authentication != null ? authentication.getName() : "creator";
        return ResponseEntity.status(HttpStatus.CREATED).body(versionService.saveDraftVersion(dto, username));
    }

    @GetMapping("/document/{docId}")
    public ResponseEntity<List<VersionResponseDto>> getVersionsByDoc(@PathVariable Long docId) {
        return ResponseEntity.ok(versionService.getVersionsByDocument(docId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<VersionResponseDto> getVersionById(@PathVariable Long id) {
        return ResponseEntity.ok(versionService.getVersionById(id));
    }

    @GetMapping("/compare")
    public ResponseEntity<Map<String, Object>> compare(@RequestParam Long docId,
                                                       @RequestParam Integer v1,
                                                       @RequestParam Integer v2) {
        return ResponseEntity.ok(versionService.compareVersions(docId, v1, v2));
    }
}