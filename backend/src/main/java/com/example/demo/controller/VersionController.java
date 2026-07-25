package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.VersionCompareDto;
import com.example.demo.dto.VersionRequestDto;
import com.example.demo.dto.VersionResponseDto;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.service.VersionService;

// import io.swagger.v3.oas.annotations.parameters.RequestBody;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/versions")
public class VersionController {

    @Autowired
    VersionService ser;

    @PostMapping()
    public ResponseEntity<VersionResponseDto> saveDraftVersion(@RequestBody @Valid VersionRequestDto dto,Authentication authentication) throws ResourceNotFoundException
    {
        VersionResponseDto responseDto=ser.saveDraftVersion(dto, authentication.getName());
        return ResponseEntity.status(201).body(responseDto);
    }

    @GetMapping("/{id}")
    public ResponseEntity<VersionResponseDto> getVersionById(@PathVariable Long id) throws ResourceNotFoundException
    {
        VersionResponseDto responseDto=ser.getVersionById(id);
        return ResponseEntity.ok(responseDto);
    }

    @GetMapping("/compare")
    public ResponseEntity<VersionCompareDto> compareVersions(@RequestParam Long docId,@RequestParam int v1,@RequestParam int v2) throws ResourceNotFoundException
    {
        VersionCompareDto response=ser.compareVersions(docId, v1, v2);
        return ResponseEntity.ok(response);
    }
    

    @GetMapping("/document/{docId}")
    public ResponseEntity<List<VersionResponseDto>> getVersionHistory(@PathVariable Long docId) throws ResourceNotFoundException
    {
        List<VersionResponseDto> responseDtos=ser.getVersionHistory(docId);
        return ResponseEntity.ok(responseDtos);
    }
}
