package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.VersionRequestDto;
import com.example.demo.dto.VersionResponseDto;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.service.VersionService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/versions")
public class VersionController {

    @Autowired
    private VersionService ser;

    // Version history
    @GetMapping("/document/{documentId}")
    @PreAuthorize("hasAnyRole('CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
    public ResponseEntity<List<VersionResponseDto>> getVersions(
            @PathVariable Long documentId)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(
                ser.getVersions(documentId)
        );
    }

    // Preview one version
    @GetMapping("/{versionId}")
    @PreAuthorize("hasAnyRole('CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
    public ResponseEntity<VersionResponseDto> getVersion(
            @PathVariable Long versionId)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(
                ser.getVersion(versionId)
        );
    }

    // Upload version
    @PostMapping("/document/{documentId}")
    @PreAuthorize("hasRole('CONTENT_CREATOR')")
    public ResponseEntity<VersionResponseDto> uploadVersion(
            @PathVariable Long documentId,
            @RequestBody @Valid VersionRequestDto dto,
            Authentication authentication)
            throws ResourceNotFoundException {

        return ResponseEntity.status(201).body(
                ser.uploadVersion(documentId, dto, authentication.getName())
        );
    }
}