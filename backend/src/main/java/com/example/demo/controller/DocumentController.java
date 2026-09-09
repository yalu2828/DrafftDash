package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.DocumentRequestDto;
import com.example.demo.dto.DocumentResponseDto;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.service.DocumentService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    @Autowired
    private DocumentService ser;

    // =========================================================
    // View all documents
    // Roles: Guest, Creator, Reviewer, Director
    // =========================================================
    @GetMapping
    @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
    public ResponseEntity<List<DocumentResponseDto>> getAll(
            @RequestParam(required = false) Long id)
            throws ResourceNotFoundException {

        List<DocumentResponseDto> dtos = ser.getDocuments(id);
        return ResponseEntity.ok(dtos);
    }

    // =========================================================
    // View document by ID
    // Roles: Guest, Creator, Reviewer, Director
    // =========================================================
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> getById(@PathVariable Long id)
            throws ResourceNotFoundException {

        DocumentResponseDto dto = ser.getById(id);
        return ResponseEntity.ok(dto);
    }

    // =========================================================
    // Create new document
    // Role: Content Creator ONLY
    // =========================================================
    @PostMapping
    @PreAuthorize("hasRole('CONTENT_CREATOR')")
    public ResponseEntity<DocumentResponseDto> create(
            @RequestBody @Valid DocumentRequestDto dto,
            Authentication authentication)
            throws ResourceNotFoundException {

        DocumentResponseDto response =
                ser.createDocument(dto, authentication.getName());

        return ResponseEntity.status(201).body(response);
    }

    // =========================================================
    // Update document
    // Role: Content Creator ONLY
    // =========================================================
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('CONTENT_CREATOR')")
    public ResponseEntity<DocumentResponseDto> update(
            @PathVariable Long id,
            @RequestBody @Valid DocumentRequestDto dto,
            Authentication authentication)
            throws ResourceNotFoundException {

        DocumentResponseDto response =
                ser.updateDocument(id, dto, authentication.getName());

        return ResponseEntity.ok(response);
    }

    // =========================================================
    // Submit document for review
    // Role: Content Creator ONLY
    // =========================================================
    @PostMapping("/{id}/submit")
    @PreAuthorize("hasRole('CONTENT_CREATOR')")
    public ResponseEntity<DocumentResponseDto> submitForReview(
            @PathVariable Long id,
            Authentication authentication)
            throws ResourceNotFoundException {

        DocumentResponseDto response =
                ser.submitForReview(id, authentication.getName());

        return ResponseEntity.ok(response);
    }

    // =========================================================
    // Retract review submission
    // Role: Content Creator ONLY
    // =========================================================
    @PostMapping("/{id}/retract")
    @PreAuthorize("hasRole('CONTENT_CREATOR')")
    public ResponseEntity<DocumentResponseDto> retractSubmission(
            @PathVariable Long id,
            Authentication authentication)
            throws ResourceNotFoundException {

        DocumentResponseDto response =
                ser.retractSubmission(id, authentication.getName());

        return ResponseEntity.ok(response);
    }

    // =========================================================
    // Delete document
    // Role: Content Creator ONLY
    // Service checks ownership of the document.
    // =========================================================
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('CONTENT_CREATOR')")
    public ResponseEntity<String> delete(
            @PathVariable Long id,
            Authentication authentication)
            throws ResourceNotFoundException {

        ser.deleteDocument(id, authentication.getName());

        return ResponseEntity.ok("Document deleted successfully");
    }

    // =========================================================
    // Archive document
    // Role: Project Director ONLY
    // =========================================================
    @PostMapping("/{id}/archive")
    @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
    public ResponseEntity<Void> archiveDocument(
            @PathVariable Long id,
            Authentication authentication)
            throws ResourceNotFoundException {

        ser.archiveDocument(id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}