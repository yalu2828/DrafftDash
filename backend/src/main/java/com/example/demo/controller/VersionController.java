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

    // =========================================================
    // Upload / Save Draft Version
    // CONTENT CREATOR ONLY
    // =========================================================
    @PostMapping
    @PreAuthorize("hasRole('CONTENT_CREATOR')")
    public ResponseEntity<VersionResponseDto> saveDraftVersion(
            @RequestBody @Valid VersionRequestDto dto,
            Authentication authentication)
            throws ResourceNotFoundException {

        VersionResponseDto response =
                ser.saveDraftVersion(dto, authentication.getName());

        return ResponseEntity.status(201).body(response);
    }

    // =========================================================
    // View Version History of a Document
    // Creator + Reviewer + Director
    // =========================================================
    @GetMapping("/document/{documentId}")
    @PreAuthorize("hasAnyRole('CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
    public ResponseEntity<List<VersionResponseDto>> getVersionHistory(
            @PathVariable Long documentId)
            throws ResourceNotFoundException {

        List<VersionResponseDto> versions =
                ser.getVersionHistory(documentId);

        return ResponseEntity.ok(versions);
    }

    // =========================================================
    // View Single Version (Preview Content)
    // Creator + Reviewer + Director
    // =========================================================
    @GetMapping("/{versionId}")
    @PreAuthorize("hasAnyRole('CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
    public ResponseEntity<VersionResponseDto> getVersionById(
            @PathVariable Long versionId)
            throws ResourceNotFoundException {

        VersionResponseDto version =
                ser.getVersionById(versionId);

        return ResponseEntity.ok(version);
    }

    // =========================================================
    // Compare Two Versions
    // Creator + Reviewer + Director
    // =========================================================
    @GetMapping("/compare/{documentId}")
    @PreAuthorize("hasAnyRole('CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
    public ResponseEntity<VersionCompareDto> compareVersions(
            @PathVariable Long documentId,
            @RequestParam int versionA,
            @RequestParam int versionB)
            throws ResourceNotFoundException {

        VersionCompareDto comparison =
                ser.compareVersions(documentId, versionA, versionB);

        return ResponseEntity.ok(comparison);
    }
}