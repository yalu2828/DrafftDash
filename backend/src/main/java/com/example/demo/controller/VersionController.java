package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.VersionCompareDto;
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

    // Save Draft Version
    @PostMapping
    @PreAuthorize("hasRole('CONTENT_CREATOR')")
    public ResponseEntity<VersionResponseDto> saveDraftVersion(
            @RequestBody @Valid VersionRequestDto dto,
            Authentication authentication)
            throws ResourceNotFoundException {

        return ResponseEntity.status(201)
                .body(ser.saveDraftVersion(dto, authentication.getName()));
    }

    // Version History
    @GetMapping("/document/{documentId}")
    @PreAuthorize("hasAnyRole('CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
    public ResponseEntity<List<VersionResponseDto>> getVersionHistory(
            @PathVariable Long documentId)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(ser.getVersionHistory(documentId));
    }

    // ---------- IMPORTANT ----------
    // Compare endpoint MUST come before /{versionId}
    @GetMapping("/compare")
    @PreAuthorize("hasAnyRole('CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
    public ResponseEntity<VersionCompareDto> compareVersions(
            @RequestParam Long documentId,
            @RequestParam Integer versionA,
            @RequestParam Integer versionB)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(
                ser.compareVersions(documentId, versionA, versionB));
    }

    // Single Version
    @GetMapping("/{versionId}")
    @PreAuthorize("hasAnyRole('CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
    public ResponseEntity<VersionResponseDto> getVersionById(
            @PathVariable Long versionId)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(ser.getVersionById(versionId));
    }
}