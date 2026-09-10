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

    public DocumentController(DocumentService documentService,
                              VersionService versionService) {
        this.documentService = documentService;
        this.versionService = versionService;
    }

    // =========================================================
    // GET ALL DOCUMENTS
    // =========================================================
    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<DocumentResponseDto>> getAll(
            @RequestParam(required = false) Long workspaceId) {

        return ResponseEntity.ok(documentService.getAllDocuments(workspaceId));
    }

    // =========================================================
    // GET DOCUMENT BY ID
    // =========================================================
    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<DocumentResponseDto> getById(
            @PathVariable Long id) {

        return ResponseEntity.ok(documentService.getDocumentById(id));
    }

    // =========================================================
    // CREATE DOCUMENT
    // =========================================================
    @PostMapping
    @PreAuthorize("hasAnyAuthority('CONTENT_CREATOR','PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> create(
            @Valid @RequestBody DocumentRequestDto dto,
            Authentication authentication) {

        String username = authentication.getName();

        DocumentResponseDto created =
                documentService.createDocument(dto, username);

        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // =========================================================
    // UPDATE DOCUMENT
    // =========================================================
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('CONTENT_CREATOR','PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> update(
            @PathVariable Long id,
            @Valid @RequestBody DocumentRequestDto dto,
            Authentication authentication) {

        String username = authentication.getName();

        return ResponseEntity.ok(
                documentService.updateDocument(id, dto, username));
    }

    // =========================================================
    // DELETE DOCUMENT
    // =========================================================
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('CONTENT_CREATOR','PROJECT_DIRECTOR')")
    public ResponseEntity<Void> delete(
            @PathVariable Long id,
            Authentication authentication) {

        documentService.deleteDocument(id, authentication.getName());

        return ResponseEntity.noContent().build();
    }

    // =========================================================
    // SUBMIT FOR REVIEW
    // =========================================================
    @PostMapping("/{id}/submit")
    @PreAuthorize("hasAnyAuthority('CONTENT_CREATOR','PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> submitForReview(
            @PathVariable Long id,
            Authentication authentication) {

        return ResponseEntity.ok(
                documentService.submitForReview(id, authentication.getName()));
    }

    // =========================================================
    // RETRACT SUBMISSION
    // =========================================================
    @PostMapping("/{id}/retract")
    @PreAuthorize("hasAnyAuthority('CONTENT_CREATOR','PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> retractSubmission(
            @PathVariable Long id,
            Authentication authentication) {

        return ResponseEntity.ok(
                documentService.retractSubmission(id, authentication.getName()));
    }

    // =========================================================
    // ARCHIVE DOCUMENT
    // =========================================================
    @PostMapping("/{id}/archive")
    @PreAuthorize("hasAuthority('PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> archiveDocument(
            @PathVariable Long id,
            Authentication authentication) {

        return ResponseEntity.ok(
                documentService.archiveDocument(id, authentication.getName()));
    }

    // =========================================================
    // VERSION HISTORY
    // =========================================================
    @GetMapping("/{id}/versions")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<VersionResponseDto>> getVersionHistory(
            @PathVariable Long id) {

        return ResponseEntity.ok(versionService.getVersionsByDocument(id));
    }
}