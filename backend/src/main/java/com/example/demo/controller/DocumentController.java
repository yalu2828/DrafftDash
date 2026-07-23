package com.example.demo.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.DocumentRequestDto;
import com.example.demo.dto.DocumentResponseDto;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.service.DocumentService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    @Autowired
    DocumentService ser;

    @GetMapping()
    public ResponseEntity<List<DocumentResponseDto>> getAll(
            @RequestParam(required = false) Long id) throws ResourceNotFoundException
    {
        List<DocumentResponseDto> dtos = ser.getDocuments(id);
        return ResponseEntity.status(200).body(dtos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<DocumentResponseDto> getById(@PathVariable Long id) throws ResourceNotFoundException
    {
        DocumentResponseDto dto=ser.getById(id);
        return ResponseEntity.status(200).body(dto);
    }
    
    @PostMapping()
    @PreAuthorize("hasRole('CONTENT_CREATOR')")
    public ResponseEntity<DocumentResponseDto> create(@RequestBody @Valid DocumentRequestDto dto,Authentication authentication) throws ResourceNotFoundException
    {
        DocumentResponseDto dto1=ser.createDocument(dto,authentication.getName());

        return ResponseEntity.status(201).body(dto1);     
    }

    @PutMapping("/{id}")
    public ResponseEntity<DocumentResponseDto> update(@PathVariable Long id,@RequestBody @Valid DocumentRequestDto dto,Authentication authentication) throws ResourceNotFoundException
    {
        DocumentResponseDto dto1=ser.updateDocument(id, dto,authentication.getName() );
        return ResponseEntity.status(200).body(dto1);
    }

    @PostMapping("/{id}/submit")
    public ResponseEntity<DocumentResponseDto> submitForReview(@PathVariable Long id,Authentication authentication) throws ResourceNotFoundException
    {
        DocumentResponseDto dto=ser.submitForReview(id, authentication.getName());
        return ResponseEntity.status(200).body(dto);
    }
    
    @PostMapping("/{id}/retract")
    public ResponseEntity<DocumentResponseDto> retractSubmission(@PathVariable Long id,Authentication authentication) throws ResourceNotFoundException
    {
        DocumentResponseDto dto=ser.retractSubmission(id, authentication.getName());
        return ResponseEntity.status(200).body(dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id,Authentication authentication) throws ResourceNotFoundException
    {
        ser.deleteDocument(id,authentication.getName());
        return ResponseEntity.status(200).body("Document deleted successfully");
    }

    @PostMapping("/{id}/archive")
    public ResponseEntity<Void> archiveDocument(@PathVariable Long id,Authentication authentication) throws ResourceNotFoundException
    {
        ser.archiveDocument(id, authentication.getName());
        return ResponseEntity.noContent().build();
    }
}
