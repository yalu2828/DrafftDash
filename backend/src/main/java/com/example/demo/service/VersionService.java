// package com.example.demo.service;

// import com.example.demo.dto.VersionCompareDto;
// import com.example.demo.dto.VersionRequestDto;
// import com.example.demo.dto.VersionResponseDto;
// import com.example.demo.entity.*;
// import com.example.demo.exception.BusinessValidationException;
// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.repository.*;
// import lombok.RequiredArgsConstructor;
// import org.springframework.stereotype.Service;
// import org.springframework.transaction.annotation.Transactional;

// import java.util.List;
// import java.util.Optional;
// import java.util.stream.Collectors;

// @Service
// @RequiredArgsConstructor
// public class VersionService {

//     private final DocumentVersionRepository versionRepository;
//     private final DocumentRepository documentRepository;
//     private final SystemUserRepository userRepository;
//     private final ReviewCycleRepository reviewCycleRepository;
//     private final AuditLogService auditLogService;

//     @Transactional
//     public VersionResponseDto saveDraftVersion(VersionRequestDto dto, String username) {
//         Document doc = documentRepository.findById(dto.getDocumentId())
//                 .orElseThrow(() -> new ResourceNotFoundException("Document not found: " + dto.getDocumentId()));
//         SystemUser user = userRepository.findByUsername(username)
//                 .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

//         if (doc.getCurrentStatus() != DocumentStatus.DRAFT && doc.getCurrentStatus() != DocumentStatus.REJECTED) {
//             throw new BusinessValidationException("Cannot add version to document in status " + doc.getCurrentStatus());
//         }

//         int nextVersion = versionRepository.countByDocument(doc) + 1;

//         DocumentVersion version = DocumentVersion.builder()
//                 .document(doc)
//                 .versionNumber(nextVersion)
//                 .contentDelta(dto.getContentDelta())
//                 .commitMessage(dto.getCommitMessage())
//                 .versionStatus(VersionStatus.DRAFT)
//                 .author(user)
//                 .build();

//         version = versionRepository.save(version);

//         doc.setLastModifiedBy(user);
//         doc.setCurrentStatus(DocumentStatus.DRAFT);
//         documentRepository.save(doc);

//         auditLogService.recordAction(user.getId(), AuditActionType.VERSION_SAVED, "DocumentVersion", version.getId(),
//                 "Saved version " + nextVersion + " for document " + doc.getTitle());

//         return mapToDto(version);
//     }

//     public List<VersionResponseDto> getVersionHistory(Long docId) {
//         Document doc = documentRepository.findById(docId)
//                 .orElseThrow(() -> new ResourceNotFoundException("Document not found: " + docId));
//         return versionRepository.findByDocumentOrderByVersionNumberDesc(doc).stream()
//                 .map(this::mapToDto)
//                 .collect(Collectors.toList());
//     }

//     public VersionResponseDto getVersionById(Long versionId) {
//         DocumentVersion v = versionRepository.findById(versionId)
//                 .orElseThrow(() -> new ResourceNotFoundException("Version not found: " + versionId));
//         return mapToDto(v);
//     }

//     public VersionCompareDto compareVersions(Long docId, int v1, int v2) {
//         List<DocumentVersion> list = versionRepository.findTwoVersions(docId, v1, v2);
//         DocumentVersion version1 = list.stream().filter(v -> v.getVersionNumber() == v1).findFirst()
//                 .orElseThrow(() -> new ResourceNotFoundException("Version " + v1 + " not found"));
//         DocumentVersion version2 = list.stream().filter(v -> v.getVersionNumber() == v2).findFirst()
//                 .orElseThrow(() -> new ResourceNotFoundException("Version " + v2 + " not found"));

//         int wc1 = countWords(version1.getContentDelta());
//         int wc2 = countWords(version2.getContentDelta());
//         int delta = wc2 - wc1;
//         double pct = (wc1 == 0) ? (wc2 > 0 ? 100.0 : 0.0) : ((double) delta / wc1) * 100.0;

//         return VersionCompareDto.builder()
//                 .versionA(mapToDto(version1))
//                 .versionB(mapToDto(version2))
//                 .wordCountA(wc1)
//                 .wordCountB(wc2)
//                 .wordCountDelta(delta)
//                 .changePercentage(Math.round(pct * 100.0) / 100.0)
//                 .build();
//     }

//     private int countWords(String text) {
//         if (text == null || text.trim().isEmpty()) return 0;
//         return text.trim().split("\\s+").length;
//     }

//     private VersionResponseDto mapToDto(DocumentVersion v) {
//         Optional<ReviewCycle> cycle = reviewCycleRepository.findByVersion(v);
//         return VersionResponseDto.builder()
//                 .id(v.getId())
//                 .documentId(v.getDocument().getId())
//                 .documentTitle(v.getDocument().getTitle())
//                 .versionNumber(v.getVersionNumber())
//                 .contentDelta(v.getContentDelta())
//                 .commitMessage(v.getCommitMessage())
//                 .versionStatus(v.getVersionStatus())
//                 .authorUsername(v.getAuthor() != null ? v.getAuthor().getUsername() : null)
//                 .createdAt(v.getCreatedAt())
//                 .reviewDecision(cycle.map(ReviewCycle::getDecision).orElse(null))
//                 .reviewerUsername(cycle.map(c -> c.getAssignedReviewer().getUsername()).orElse(null))
//                 .build();
//     }
// }

package com.example.demo.service;

import com.example.demo.dto.VersionCompareDto;
import com.example.demo.dto.VersionRequestDto;
import com.example.demo.dto.VersionResponseDto;
import com.example.demo.entity.*;
import com.example.demo.exception.BusinessValidationException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class VersionService {

    private final DocumentVersionRepository versionRepository;
    private final DocumentRepository documentRepository;
    private final SystemUserRepository userRepository;
    private final ReviewCycleRepository reviewCycleRepository;
    private final AuditLogService auditLogService;

    @Transactional
    public VersionResponseDto saveDraftVersion(VersionRequestDto dto, String username) {
        Document doc = documentRepository.findById(dto.getDocumentId())
                .orElseThrow(() -> new ResourceNotFoundException("Document not found: " + dto.getDocumentId()));
        SystemUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        if (doc.getCurrentStatus() == DocumentStatus.IN_REVIEW) {
            throw new BusinessValidationException("Cannot add version while document is currently IN_REVIEW");
        }

        if (doc.getCurrentStatus() == DocumentStatus.ARCHIVED) {
            throw new BusinessValidationException("Cannot modify an ARCHIVED document");
        }

        int nextVersion = versionRepository.countByDocument(doc) + 1;

        DocumentVersion version = DocumentVersion.builder()
                .document(doc)
                .versionNumber(nextVersion)
                .contentDelta(dto.getContentDelta() != null && !dto.getContentDelta().trim().isEmpty()
                        ? dto.getContentDelta() : "Updated version content")
                .commitMessage(dto.getCommitMessage() != null && !dto.getCommitMessage().trim().isEmpty()
                        ? dto.getCommitMessage() : "Revision v" + nextVersion)
                .versionStatus(VersionStatus.DRAFT)
                .author(user)
                .build();

        version = versionRepository.save(version);

        doc.setLastModifiedBy(user);
        doc.setCurrentStatus(DocumentStatus.DRAFT);
        documentRepository.save(doc);

        auditLogService.recordAction(user.getId(), AuditActionType.VERSION_SAVED, "DocumentVersion", version.getId(),
                "Saved version " + nextVersion + " for document " + doc.getTitle());

        return mapToDto(version);
    }

    public List<VersionResponseDto> getVersionHistory(Long docId) {
        Document doc = documentRepository.findById(docId)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found: " + docId));
        return versionRepository.findByDocumentOrderByVersionNumberDesc(doc).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public VersionResponseDto getVersionById(Long versionId) {
        DocumentVersion v = versionRepository.findById(versionId)
                .orElseThrow(() -> new ResourceNotFoundException("Version not found: " + versionId));
        return mapToDto(v);
    }

    public VersionCompareDto compareVersions(Long docId, int v1, int v2) {
        List<DocumentVersion> list = versionRepository.findTwoVersions(docId, v1, v2);
        DocumentVersion version1 = list.stream().filter(v -> v.getVersionNumber() == v1).findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Version " + v1 + " not found"));
        DocumentVersion version2 = list.stream().filter(v -> v.getVersionNumber() == v2).findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Version " + v2 + " not found"));

        int wc1 = countWords(version1.getContentDelta());
        int wc2 = countWords(version2.getContentDelta());
        int delta = wc2 - wc1;
        double pct = (wc1 == 0) ? (wc2 > 0 ? 100.0 : 0.0) : ((double) delta / wc1) * 100.0;

        return VersionCompareDto.builder()
                .versionA(mapToDto(version1))
                .versionB(mapToDto(version2))
                .wordCountA(wc1)
                .wordCountB(wc2)
                .wordCountDelta(delta)
                .changePercentage(Math.round(pct * 100.0) / 100.0)
                .build();
    }

    private int countWords(String text) {
        if (text == null || text.trim().isEmpty()) return 0;
        return text.trim().split("\\s+").length;
    }

    private VersionResponseDto mapToDto(DocumentVersion v) {
        Optional<ReviewCycle> cycle = reviewCycleRepository.findByVersion(v);
        return VersionResponseDto.builder()
                .id(v.getId())
                .documentId(v.getDocument().getId())
                .documentTitle(v.getDocument().getTitle())
                .versionNumber(v.getVersionNumber())
                .contentDelta(v.getContentDelta())
                .commitMessage(v.getCommitMessage())
                .versionStatus(v.getVersionStatus())
                .authorUsername(v.getAuthor() != null ? v.getAuthor().getUsername() : null)
                .createdAt(v.getCreatedAt())
                .reviewDecision(cycle.map(ReviewCycle::getDecision).orElse(null))
                .reviewerUsername(cycle.map(c -> c.getAssignedReviewer().getUsername()).orElse(null))
                .build();
    }
}