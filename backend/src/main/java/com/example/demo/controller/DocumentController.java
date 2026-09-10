// // package com.example.demo.controller;

// // import java.util.List;

// // import org.springframework.beans.factory.annotation.Autowired;
// // import org.springframework.http.ResponseEntity;
// // import org.springframework.security.access.prepost.PreAuthorize;
// // import org.springframework.security.core.Authentication;
// // import org.springframework.web.bind.annotation.*;

// // import com.example.demo.dto.DocumentRequestDto;
// // import com.example.demo.dto.DocumentResponseDto;
// // import com.example.demo.exception.ResourceNotFoundException;
// // import com.example.demo.service.DocumentService;

// // import jakarta.validation.Valid;

// // @RestController
// // @RequestMapping("/api/documents")
// // public class DocumentController {

// //     @Autowired
// //     private DocumentService ser;

// //     // View all documents
// //     @GetMapping
// //     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
// //     public ResponseEntity<List<DocumentResponseDto>> getAll(
// //             @RequestParam(required = false) Long id)
// //             throws ResourceNotFoundException {

// //         return ResponseEntity.ok(ser.getDocuments(id));
// //     }

// //     // View one document
// //     @GetMapping("/{id}")
// //     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
// //     public ResponseEntity<DocumentResponseDto> getById(@PathVariable Long id)
// //             throws ResourceNotFoundException {

// //         return ResponseEntity.ok(ser.getById(id));
// //     }

// //     // Create document
// //     @PostMapping
// //     @PreAuthorize("hasRole('CONTENT_CREATOR')")
// //     public ResponseEntity<DocumentResponseDto> create(
// //             @RequestBody @Valid DocumentRequestDto dto,
// //             Authentication authentication)
// //             throws ResourceNotFoundException {

// //         return ResponseEntity.status(201)
// //                 .body(ser.createDocument(dto, authentication.getName()));
// //     }

// //     // Update document
// //     @PutMapping("/{id}")
// //     @PreAuthorize("hasRole('CONTENT_CREATOR')")
// //     public ResponseEntity<DocumentResponseDto> update(
// //             @PathVariable Long id,
// //             @RequestBody @Valid DocumentRequestDto dto,
// //             Authentication authentication)
// //             throws ResourceNotFoundException {

// //         return ResponseEntity.ok(
// //                 ser.updateDocument(id, dto, authentication.getName())
// //         );
// //     }

// //     // Submit document
// //     @PostMapping("/{id}/submit")
// //     @PreAuthorize("hasRole('CONTENT_CREATOR')")
// //     public ResponseEntity<DocumentResponseDto> submit(
// //             @PathVariable Long id,
// //             Authentication authentication)
// //             throws ResourceNotFoundException {

// //         return ResponseEntity.ok(
// //                 ser.submitForReview(id, authentication.getName())
// //         );
// //     }

// //     // Retract
// //     @PostMapping("/{id}/retract")
// //     @PreAuthorize("hasRole('CONTENT_CREATOR')")
// //     public ResponseEntity<DocumentResponseDto> retract(
// //             @PathVariable Long id,
// //             Authentication authentication)
// //             throws ResourceNotFoundException {

// //         return ResponseEntity.ok(
// //                 ser.retractSubmission(id, authentication.getName())
// //         );
// //     }

// //     // Delete
// //     @DeleteMapping("/{id}")
// //     @PreAuthorize("hasRole('CONTENT_CREATOR')")
// //     public ResponseEntity<String> delete(
// //             @PathVariable Long id,
// //             Authentication authentication)
// //             throws ResourceNotFoundException {

// //         ser.deleteDocument(id, authentication.getName());

// //         return ResponseEntity.ok("Document deleted successfully");
// //     }

// //     // Archive
// //     @PostMapping("/{id}/archive")
// //     @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
// //     public ResponseEntity<Void> archive(
// //             @PathVariable Long id,
// //             Authentication authentication)
// //             throws ResourceNotFoundException {

// //         ser.archiveDocument(id, authentication.getName());

// //         return ResponseEntity.noContent().build();
// //     }
// // }

// package com.example.demo.controller;

// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.security.core.Authentication;
// import org.springframework.web.bind.annotation.*;

// import com.example.demo.dto.DocumentRequestDto;
// import com.example.demo.dto.DocumentResponseDto;
// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.service.DocumentService;

// import jakarta.validation.Valid;

// @RestController
// @RequestMapping("/api/documents")
// public class DocumentController {

//     @Autowired
//     private DocumentService ser;

//     // =========================================================
//     // VIEW DOCUMENTS
//     // Creator + Reviewer + Director + Guest
//     // =========================================================
//     @GetMapping
//     @PreAuthorize("hasAnyRole('CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR','GUEST_OBSERVER')")
//     public ResponseEntity<List<DocumentResponseDto>> getAll(
//             @RequestParam(required = false) Long workspaceId,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         return ResponseEntity.ok(
//                 ser.getDocuments(workspaceId, authentication.getName()));
//     }

//     // =========================================================
//     // VIEW SINGLE DOCUMENT
//     // Creator + Reviewer + Director + Guest
//     // =========================================================
//     @GetMapping("/{id}")
//     @PreAuthorize("hasAnyRole('CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR','GUEST_OBSERVER')")
//     public ResponseEntity<DocumentResponseDto> getById(
//             @PathVariable Long id,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         return ResponseEntity.ok(
//                 ser.getById(id, authentication.getName()));
//     }

//     // =========================================================
//     // CREATE DOCUMENT
//     // CONTENT CREATOR ONLY
//     // =========================================================
//     @PostMapping
//     @PreAuthorize("hasRole('CONTENT_CREATOR')")
//     public ResponseEntity<DocumentResponseDto> create(
//             @RequestBody @Valid DocumentRequestDto dto,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         DocumentResponseDto response =
//                 ser.createDocument(dto, authentication.getName());

//         return ResponseEntity.status(201).body(response);
//     }

//     // =========================================================
//     // UPDATE DOCUMENT
//     // CONTENT CREATOR ONLY
//     // =========================================================
//     @PutMapping("/{id}")
//     @PreAuthorize("hasRole('CONTENT_CREATOR')")
//     public ResponseEntity<DocumentResponseDto> update(
//             @PathVariable Long id,
//             @RequestBody @Valid DocumentRequestDto dto,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         return ResponseEntity.ok(
//                 ser.updateDocument(id, dto, authentication.getName()));
//     }

//     // =========================================================
//     // SUBMIT FOR REVIEW
//     // CONTENT CREATOR ONLY
//     // =========================================================
//     @PostMapping("/{id}/submit")
//     @PreAuthorize("hasRole('CONTENT_CREATOR')")
//     public ResponseEntity<DocumentResponseDto> submitForReview(
//             @PathVariable Long id,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         DocumentResponseDto response =
//                 ser.submitForReview(id, authentication.getName());

//         return ResponseEntity.ok(response);
//     }

//     // =========================================================
//     // RETRACT SUBMISSION
//     // CONTENT CREATOR ONLY
//     // =========================================================
//     @PostMapping("/{id}/retract")
//     @PreAuthorize("hasRole('CONTENT_CREATOR')")
//     public ResponseEntity<DocumentResponseDto> retractSubmission(
//             @PathVariable Long id,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         DocumentResponseDto response =
//                 ser.retractSubmission(id, authentication.getName());

//         return ResponseEntity.ok(response);
//     }

//     // =========================================================
//     // ARCHIVE DOCUMENT
//     // PROJECT DIRECTOR ONLY
//     // =========================================================
//     @PostMapping("/{id}/archive")
//     @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
//     public ResponseEntity<DocumentResponseDto> archiveDocument(
//             @PathVariable Long id,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         DocumentResponseDto response =
//                 ser.archiveDocument(id, authentication.getName());

//         return ResponseEntity.ok(response);
//     }

//     // =========================================================
//     // DELETE DOCUMENT
//     // CONTENT CREATOR ONLY (Own Draft Only)
//     // =========================================================
//     @DeleteMapping("/{id}")
//     @PreAuthorize("hasRole('CONTENT_CREATOR')")
//     public ResponseEntity<String> delete(
//             @PathVariable Long id,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         ser.deleteDocument(id, authentication.getName());

//         return ResponseEntity.ok("Document deleted successfully");
//     }
// }

package com.example.demo.controller;

import com.example.demo.dto.DocumentRequestDto;
import com.example.demo.dto.DocumentResponseDto;
import com.example.demo.dto.VersionResponseDto;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.service.DocumentService;
import com.example.demo.service.VersionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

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
        return ResponseEntity.ok(documentService.getAllDocuments(workspaceId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<DocumentResponseDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(documentService.getDocumentById(id));
    }
    // =====================================================
// COMPATIBILITY METHODS (For DocumentController)
// =====================================================

@Transactional(readOnly = true)
public List<DocumentResponseDto> getAllDocuments(Long workspaceId) {

    List<Document> docs = (workspaceId == null)
            ? documentRepository.findAll()
            : documentRepository.findByWorkspaceId(workspaceId);

    return docs.stream()
            .map(this::mapToDto)
            .collect(Collectors.toList());
}

@Transactional(readOnly = true)
public DocumentResponseDto getDocumentById(Long id) {

    Document document = documentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

    return mapToDto(document);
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
    @PreAuthorize("hasAuthority('PROJECT_DIRECTOR') or hasAuthority('CONTENT_CREATOR')")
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
    public ResponseEntity<DocumentResponseDto> retractSubmission(@PathVariable Long id,
                                                                 Authentication authentication) {
        String username = authentication != null ? authentication.getName() : "creator";
        return ResponseEntity.ok(documentService.retractSubmission(id, username));
    }

    @PostMapping("/{id}/archive")
    @PreAuthorize("hasAuthority('PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> archiveDocument(@PathVariable Long id,
                                                               Authentication authentication) {
        String username = authentication != null ? authentication.getName() : "director";
        return ResponseEntity.ok(documentService.archiveDocument(id, username));
    }

    @GetMapping("/{id}/versions")
    public ResponseEntity<List<VersionResponseDto>> getVersionHistory(@PathVariable Long id) {
        return ResponseEntity.ok(versionService.getVersionsByDocument(id));
    }
}