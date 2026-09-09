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

    // View all documents
    @GetMapping
    @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
    public ResponseEntity<List<DocumentResponseDto>> getAll(
            @RequestParam(required = false) Long id)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(ser.getDocuments(id));
    }

    // View one document
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> getById(@PathVariable Long id)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(ser.getById(id));
    }

    // Create document
    @PostMapping
    @PreAuthorize("hasRole('CONTENT_CREATOR')")
    public ResponseEntity<DocumentResponseDto> create(
            @RequestBody @Valid DocumentRequestDto dto,
            Authentication authentication)
            throws ResourceNotFoundException {

        return ResponseEntity.status(201)
                .body(ser.createDocument(dto, authentication.getName()));
    }

    // Update document
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('CONTENT_CREATOR')")
    public ResponseEntity<DocumentResponseDto> update(
            @PathVariable Long id,
            @RequestBody @Valid DocumentRequestDto dto,
            Authentication authentication)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(
                ser.updateDocument(id, dto, authentication.getName())
        );
    }

    // Submit document
    @PostMapping("/{id}/submit")
    @PreAuthorize("hasRole('CONTENT_CREATOR')")
    public ResponseEntity<DocumentResponseDto> submit(
            @PathVariable Long id,
            Authentication authentication)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(
                ser.submitForReview(id, authentication.getName())
        );
    }

    // Retract
    @PostMapping("/{id}/retract")
    @PreAuthorize("hasRole('CONTENT_CREATOR')")
    public ResponseEntity<DocumentResponseDto> retract(
            @PathVariable Long id,
            Authentication authentication)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(
                ser.retractSubmission(id, authentication.getName())
        );
    }

    // Delete
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('CONTENT_CREATOR')")
    public ResponseEntity<String> delete(
            @PathVariable Long id,
            Authentication authentication)
            throws ResourceNotFoundException {

        ser.deleteDocument(id, authentication.getName());

        return ResponseEntity.ok("Document deleted successfully");
    }

    // Archive
    @PostMapping("/{id}/archive")
    @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
    public ResponseEntity<Void> archive(
            @PathVariable Long id,
            Authentication authentication)
            throws ResourceNotFoundException {

        ser.archiveDocument(id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}