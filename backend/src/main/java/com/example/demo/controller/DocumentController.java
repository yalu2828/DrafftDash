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

//     // View all documents
//     @GetMapping
//     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
//     public ResponseEntity<List<DocumentResponseDto>> getAll(
//             @RequestParam(required = false) Long id)
//             throws ResourceNotFoundException {

//         return ResponseEntity.ok(ser.getDocuments(id));
//     }

//     // View one document
//     @GetMapping("/{id}")
//     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
//     public ResponseEntity<DocumentResponseDto> getById(@PathVariable Long id)
//             throws ResourceNotFoundException {

//         return ResponseEntity.ok(ser.getById(id));
//     }

//     // Create document
//     @PostMapping
//     @PreAuthorize("hasRole('CONTENT_CREATOR')")
//     public ResponseEntity<DocumentResponseDto> create(
//             @RequestBody @Valid DocumentRequestDto dto,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         return ResponseEntity.status(201)
//                 .body(ser.createDocument(dto, authentication.getName()));
//     }

//     // Update document
//     @PutMapping("/{id}")
//     @PreAuthorize("hasRole('CONTENT_CREATOR')")
//     public ResponseEntity<DocumentResponseDto> update(
//             @PathVariable Long id,
//             @RequestBody @Valid DocumentRequestDto dto,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         return ResponseEntity.ok(
//                 ser.updateDocument(id, dto, authentication.getName())
//         );
//     }

//     // Submit document
//     @PostMapping("/{id}/submit")
//     @PreAuthorize("hasRole('CONTENT_CREATOR')")
//     public ResponseEntity<DocumentResponseDto> submit(
//             @PathVariable Long id,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         return ResponseEntity.ok(
//                 ser.submitForReview(id, authentication.getName())
//         );
//     }

//     // Retract
//     @PostMapping("/{id}/retract")
//     @PreAuthorize("hasRole('CONTENT_CREATOR')")
//     public ResponseEntity<DocumentResponseDto> retract(
//             @PathVariable Long id,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         return ResponseEntity.ok(
//                 ser.retractSubmission(id, authentication.getName())
//         );
//     }

//     // Delete
//     @DeleteMapping("/{id}")
//     @PreAuthorize("hasRole('CONTENT_CREATOR')")
//     public ResponseEntity<String> delete(
//             @PathVariable Long id,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         ser.deleteDocument(id, authentication.getName());

//         return ResponseEntity.ok("Document deleted successfully");
//     }

//     // Archive
//     @PostMapping("/{id}/archive")
//     @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
//     public ResponseEntity<Void> archive(
//             @PathVariable Long id,
//             Authentication authentication)
//             throws ResourceNotFoundException {

//         ser.archiveDocument(id, authentication.getName());

//         return ResponseEntity.noContent().build();
//     }
// }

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
    // VIEW DOCUMENTS
    // Creator + Reviewer + Director + Guest
    // =========================================================
    @GetMapping
    @PreAuthorize("hasAnyRole('CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR','GUEST_OBSERVER')")
    public ResponseEntity<List<DocumentResponseDto>> getAll(
            @RequestParam(required = false) Long workspaceId,
            Authentication authentication)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(
                ser.getDocuments(workspaceId, authentication.getName()));
    }

    // =========================================================
    // VIEW SINGLE DOCUMENT
    // Creator + Reviewer + Director + Guest
    // =========================================================
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR','GUEST_OBSERVER')")
    public ResponseEntity<DocumentResponseDto> getById(
            @PathVariable Long id,
            Authentication authentication)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(
                ser.getById(id, authentication.getName()));
    }

    // =========================================================
    // CREATE DOCUMENT
    // CONTENT CREATOR ONLY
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
    // UPDATE DOCUMENT
    // CONTENT CREATOR ONLY
    // =========================================================
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('CONTENT_CREATOR')")
    public ResponseEntity<DocumentResponseDto> update(
            @PathVariable Long id,
            @RequestBody @Valid DocumentRequestDto dto,
            Authentication authentication)
            throws ResourceNotFoundException {

        return ResponseEntity.ok(
                ser.updateDocument(id, dto, authentication.getName()));
    }

    // =========================================================
    // SUBMIT FOR REVIEW
    // CONTENT CREATOR ONLY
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
    // RETRACT SUBMISSION
    // CONTENT CREATOR ONLY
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
    // ARCHIVE DOCUMENT
    // PROJECT DIRECTOR ONLY
    // =========================================================
    @PostMapping("/{id}/archive")
    @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
    public ResponseEntity<DocumentResponseDto> archiveDocument(
            @PathVariable Long id,
            Authentication authentication)
            throws ResourceNotFoundException {

        DocumentResponseDto response =
                ser.archiveDocument(id, authentication.getName());

        return ResponseEntity.ok(response);
    }

    // =========================================================
    // DELETE DOCUMENT
    // CONTENT CREATOR ONLY (Own Draft Only)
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
}