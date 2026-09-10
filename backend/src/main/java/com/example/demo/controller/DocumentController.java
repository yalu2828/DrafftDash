// package com.example.demo.controller;

// import com.example.demo.dto.DocumentRequestDto;
// import com.example.demo.dto.DocumentResponseDto;
// import com.example.demo.service.DocumentService;
// import jakarta.validation.Valid;
// import lombok.RequiredArgsConstructor;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.security.core.Authentication;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;

// @RestController
// @RequestMapping("/api/documents")
// @RequiredArgsConstructor
// public class DocumentController {

//     private final DocumentService documentService;

//     @GetMapping
//     public ResponseEntity<List<DocumentResponseDto>> getAll(@RequestParam(required = false) Long workspaceId) {
//         return ResponseEntity.ok(documentService.getDocuments(workspaceId));
//     }

//     @GetMapping("/{id}")
//     public ResponseEntity<DocumentResponseDto> getById(@PathVariable Long id) {
//         return ResponseEntity.ok(documentService.getById(id));
//     }

//     @PostMapping
//     @PreAuthorize("hasRole('CONTENT_CREATOR')")
//     public ResponseEntity<DocumentResponseDto> create(@Valid @RequestBody DocumentRequestDto dto, Authentication authentication) {
//         return ResponseEntity.status(HttpStatus.CREATED).body(documentService.createDocument(dto, authentication.getName()));
//     }

//     @PutMapping("/{id}")
//     @PreAuthorize("hasRole('CONTENT_CREATOR')")
//     public ResponseEntity<DocumentResponseDto> update(@PathVariable Long id, @Valid @RequestBody DocumentRequestDto dto, Authentication authentication) {
//         return ResponseEntity.ok(documentService.updateDocument(id, dto, authentication.getName()));
//     }

//     @PostMapping("/{id}/submit")
//     @PreAuthorize("hasRole('CONTENT_CREATOR')")
//     public ResponseEntity<DocumentResponseDto> submit(@PathVariable Long id, Authentication authentication) {
//         return ResponseEntity.ok(documentService.submitForReview(id, authentication.getName()));
//     }

//     @PostMapping("/{id}/retract")
//     @PreAuthorize("hasRole('CONTENT_CREATOR')")
//     public ResponseEntity<DocumentResponseDto> retract(@PathVariable Long id, Authentication authentication) {
//         return ResponseEntity.ok(documentService.retractSubmission(id, authentication.getName()));
//     }

//     @DeleteMapping("/{id}")
//     @PreAuthorize("hasAnyRole('PROJECT_DIRECTOR', 'CONTENT_CREATOR')")
//     public ResponseEntity<String> delete(@PathVariable Long id, Authentication authentication) {
//         documentService.deleteDocument(id, authentication.getName());
//         return ResponseEntity.ok("Document deleted successfully");
//     }

//     @PostMapping("/{id}/archive")
//     @PreAuthorize("hasAnyRole('PROJECT_DIRECTOR', 'CONTENT_CREATOR')")
//     public ResponseEntity<Void> archive(@PathVariable Long id, Authentication authentication) {
//         documentService.archiveDocument(id, authentication.getName());
//         return ResponseEntity.noContent().build();
//     }
// }

package com.example.demo.controller;

import com.example.demo.dto.DocumentRequestDto;
import com.example.demo.dto.DocumentResponseDto;
import com.example.demo.service.DocumentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/documents")
@RequiredArgsConstructor
public class DocumentController {

    private final DocumentService documentService;

    @GetMapping
    public ResponseEntity<List<DocumentResponseDto>> getAll(@RequestParam(required = false) Long workspaceId) {
        return ResponseEntity.ok(documentService.getDocuments(workspaceId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<DocumentResponseDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(documentService.getById(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('CONTENT_CREATOR', 'PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> create(@Valid @RequestBody DocumentRequestDto dto, Authentication authentication) {
        return ResponseEntity.status(HttpStatus.CREATED).body(documentService.createDocument(dto, authentication.getName()));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('CONTENT_CREATOR', 'PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> update(@PathVariable Long id, @Valid @RequestBody DocumentRequestDto dto, Authentication authentication) {
        return ResponseEntity.ok(documentService.updateDocument(id, dto, authentication.getName()));
    }

    @PostMapping("/{id}/submit")
    @PreAuthorize("hasAnyRole('CONTENT_CREATOR', 'PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> submit(@PathVariable Long id, Authentication authentication) {
        return ResponseEntity.ok(documentService.submitForReview(id, authentication.getName()));
    }

    @PostMapping("/{id}/retract")
    @PreAuthorize("hasAnyRole('CONTENT_CREATOR', 'PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> retract(@PathVariable Long id, Authentication authentication) {
        return ResponseEntity.ok(documentService.retractSubmission(id, authentication.getName()));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('PROJECT_DIRECTOR', 'CONTENT_CREATOR')")
    public ResponseEntity<String> delete(@PathVariable Long id, Authentication authentication) {
        documentService.deleteDocument(id, authentication.getName());
        return ResponseEntity.ok("Document deleted successfully");
    }

    @PostMapping("/{id}/archive")
    @PreAuthorize("hasAnyRole('PROJECT_DIRECTOR', 'CONTENT_CREATOR')")
    public ResponseEntity<Void> archive(@PathVariable Long id, Authentication authentication) {
        documentService.archiveDocument(id, authentication.getName());
        return ResponseEntity.noContent().build();
    }
}