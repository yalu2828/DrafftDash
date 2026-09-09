package com.example.demo.controller;

import com.example.demo.dto.DocumentRequestDto;
import com.example.demo.dto.DocumentResponseDto;
import com.example.demo.dto.VersionResponseDto;
import com.example.demo.service.DocumentService;
import com.example.demo.service.VersionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    private final DocumentService documentService;
    private final VersionService versionService;

    public DocumentController(DocumentService documentService, VersionService versionService) {
        this.documentService = documentService;
        this.versionService = versionService;
    }

    @PostMapping
    @PreAuthorize("hasAuthority('CONTENT_CREATOR') or hasAuthority('PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> create(@Valid @RequestBody DocumentRequestDto dto,
                                                     Authentication authentication) {
        String username = authentication != null ? authentication.getName() : "creator";
        DocumentResponseDto created = documentService.createDocument(dto, username);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping
    public ResponseEntity<List<DocumentResponseDto>> getAll(@RequestParam(required = false) Long workspaceId) {
        return ResponseEntity.ok(documentService.getDocuments(workspaceId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<List<DocumentResponseDto>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(documentService.getDocuments(id));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('CONTENT_CREATOR') or hasAuthority('PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> update(@PathVariable Long id,
                                                     @Valid @RequestBody DocumentRequestDto dto,
                                                     Authentication authentication) {
        String username = authentication != null ? authentication.getName() : "creator";
        return ResponseEntity.ok(documentService.updateDocument(id, dto, username));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('CONTENT_CREATOR') or hasAuthority('PROJECT_DIRECTOR')")
    public ResponseEntity<Void> delete(@PathVariable Long id,
                                       Authentication authentication) {
        String username = authentication != null ? authentication.getName() : "creator";
        documentService.deleteDocument(id, username);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/submit")
    @PreAuthorize("hasAuthority('CONTENT_CREATOR') or hasAuthority('PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> submitForReview(@PathVariable Long id,
                                                               Authentication authentication) {
        String username = authentication != null ? authentication.getName() : "creator";
        return ResponseEntity.ok(documentService.submitForReview(id, username));
    }

    @PostMapping("/{id}/retract")
    @PreAuthorize("hasAuthority('CONTENT_CREATOR') or hasAuthority('PROJECT_DIRECTOR')")
    public ResponseEntity<Object> retractReview(@PathVariable Long id,
                                                             Authentication authentication) {
        String username = authentication != null ? authentication.getName() : "creator";
        return ResponseEntity.ok(documentService.retractReview(id, username));
    }

    @PostMapping("/{id}/archive")
    @PreAuthorize("hasAuthority('CONTENT_CREATOR') or hasAuthority('PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> archiveDocument(@PathVariable Long id,
                                                               Authentication authentication) {
        String username = authentication != null ? authentication.getName() : "director";
        return ResponseEntity.ok(documentService.archiveDocument(id, username));
    }

    @GetMapping("/{id}/versions")
    public ResponseEntity<List<VersionResponseDto>> getVersionHistory(@PathVariable Long id) {
        return ResponseEntity.ok(((Object) versionService).getVersionsByDocument(id));
    }
}