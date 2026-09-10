// package com.example.demo.service;

// import java.util.ArrayList;
// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import com.example.demo.dto.VersionCompareDto;
// import com.example.demo.dto.VersionRequestDto;
// import com.example.demo.dto.VersionResponseDto;
// import com.example.demo.entity.Document;
// import com.example.demo.entity.DocumentStatus;
// import com.example.demo.entity.DocumentVersion;
// import com.example.demo.entity.SystemUser;
// import com.example.demo.entity.VersionStatus;
// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.repository.DocumentRepository;
// import com.example.demo.repository.DocumentVersionRepository;
// import com.example.demo.repository.ReviewCycleRepository;
// import com.example.demo.repository.SystemUserRepository;

// @Service
// public class VersionService {

//     @Autowired
//     private DocumentVersionRepository documentVersionRepository;

//     @Autowired
//     private DocumentRepository documentRepository;

//     @Autowired
//     private SystemUserRepository systemUserRepository;

//     @Autowired
//     private ReviewCycleRepository reviewCycleRepository;

//     // =========================================================
//     // SAVE DRAFT VERSION
//     // =========================================================
//     public VersionResponseDto saveDraftVersion(
//             VersionRequestDto dto,
//             String username)
//             throws ResourceNotFoundException {

//         Document document = documentRepository.findById(dto.getDocumentId())
//                 .orElseThrow(() ->
//                         new ResourceNotFoundException("Document not found"));

//         SystemUser user = systemUserRepository.findByUsername(username)
//                 .orElseThrow(() ->
//                         new ResourceNotFoundException("User not found"));

//         if (!(document.getCurrentStatus() == DocumentStatus.DRAFT
//                 || document.getCurrentStatus() == DocumentStatus.REJECTED)) {

//             throw new RuntimeException(
//                     "Cannot create a new version while document is under review or archived.");
//         }

//         int versionNumber =
//                 documentVersionRepository.countByDocument(document) + 1;

//         DocumentVersion version = new DocumentVersion();

//         version.setDocument(document);
//         version.setVersionNumber(versionNumber);
//         version.setContentDelta(dto.getContentDelta());
//         version.setCommitMessage(dto.getCommitMessage());
//         version.setVersionStatus(VersionStatus.DRAFT);
//         version.setAuthor(user);

//         version = documentVersionRepository.save(version);

//         document.setLastModifiedBy(user);
//         documentRepository.save(document);

//         VersionResponseDto response = new VersionResponseDto();

//         response.setId(version.getId());
//         response.setDocumentId(document.getId());
//         response.setDocumentTitle(document.getTitle());
//         response.setVersionNumber(version.getVersionNumber());
//         response.setCommitMessage(version.getCommitMessage());
//         response.setContentDelta(version.getContentDelta());
//         response.setVersionStatus(version.getVersionStatus());
//         response.setAuthorUsername(user.getUsername());
//         response.setCreatedAt(version.getCreatedAt());

//         return response;
//     }

//     // =========================================================
//     // VERSION HISTORY
//     // =========================================================
//     public List<VersionResponseDto> getVersionHistory(Long docId)
//             throws ResourceNotFoundException {

//         Document document = documentRepository.findById(docId)
//                 .orElseThrow(() ->
//                         new ResourceNotFoundException("Document not found"));

//         List<DocumentVersion> versions =
//                 documentVersionRepository.findByDocumentOrderByVersionNumberDesc(document);

//         List<VersionResponseDto> list = new ArrayList<>();

//         for (DocumentVersion version : versions) {

//             VersionResponseDto dto = new VersionResponseDto();

//             dto.setId(version.getId());
//             dto.setDocumentId(document.getId());
//             dto.setDocumentTitle(document.getTitle());
//             dto.setVersionNumber(version.getVersionNumber());
//             dto.setCommitMessage(version.getCommitMessage());
//             dto.setContentDelta(version.getContentDelta());
//             dto.setVersionStatus(version.getVersionStatus());
//             dto.setAuthorUsername(version.getAuthor().getUsername());
//             dto.setCreatedAt(version.getCreatedAt());

//             reviewCycleRepository.findByVersion(version).ifPresent(review -> {
//                 dto.setReviewDecision(review.getDecision());

//                 if (review.getAssignedReviewer() != null) {
//                     dto.setReviewerUsername(
//                             review.getAssignedReviewer().getUsername());
//                 }
//             });

//             list.add(dto);
//         }

//         return list;
//     }

//     // =========================================================
//     // SINGLE VERSION PREVIEW
//     // =========================================================
//     public VersionResponseDto getVersionById(Long versionId)
//             throws ResourceNotFoundException {

//         DocumentVersion version = documentVersionRepository.findById(versionId)
//                 .orElseThrow(() ->
//                         new ResourceNotFoundException("Version not found"));

//         VersionResponseDto dto = new VersionResponseDto();

//         dto.setId(version.getId());
//         dto.setDocumentId(version.getDocument().getId());
//         dto.setDocumentTitle(version.getDocument().getTitle());
//         dto.setVersionNumber(version.getVersionNumber());
//         dto.setCommitMessage(version.getCommitMessage());
//         dto.setContentDelta(version.getContentDelta());
//         dto.setVersionStatus(version.getVersionStatus());
//         dto.setAuthorUsername(version.getAuthor().getUsername());
//         dto.setCreatedAt(version.getCreatedAt());

//         reviewCycleRepository.findByVersion(version).ifPresent(review -> {
//             dto.setReviewDecision(review.getDecision());

//             if (review.getAssignedReviewer() != null) {
//                 dto.setReviewerUsername(
//                         review.getAssignedReviewer().getUsername());
//             }
//         });

//         return dto;
//     }

//     // =========================================================
//     // COMPARE TWO VERSIONS
//     // =========================================================
//     public VersionCompareDto compareVersions(
//             Long docId,
//             int v1,
//             int v2)
//             throws ResourceNotFoundException {

//         List<DocumentVersion> versions =
//                 documentVersionRepository.findTwoVersions(docId, v1, v2);

//         if (versions.size() != 2) {
//             throw new ResourceNotFoundException("Versions not found");
//         }

//         DocumentVersion versionA = versions.get(0);
//         DocumentVersion versionB = versions.get(1);

//         String contentA =
//                 versionA.getContentDelta() == null ? "" : versionA.getContentDelta();

//         String contentB =
//                 versionB.getContentDelta() == null ? "" : versionB.getContentDelta();

//         int wordCountA =
//                 contentA.isBlank() ? 0 : contentA.trim().split("\\s+").length;

//         int wordCountB =
//                 contentB.isBlank() ? 0 : contentB.trim().split("\\s+").length;

//         VersionRequestDto dtoA = new VersionRequestDto();
//         dtoA.setDocumentId(docId);
//         dtoA.setCommitMessage(versionA.getCommitMessage());
//         dtoA.setContentDelta(contentA);

//         VersionRequestDto dtoB = new VersionRequestDto();
//         dtoB.setDocumentId(docId);
//         dtoB.setCommitMessage(versionB.getCommitMessage());
//         dtoB.setContentDelta(contentB);

//         VersionCompareDto response = new VersionCompareDto();

//         response.setVersionA(dtoA);
//         response.setVersionB(dtoB);

//         response.setWordCountA(wordCountA);
//         response.setWordCountB(wordCountB);

//         int delta = Math.abs(wordCountA - wordCountB);

//         response.setWordCountDelta(delta);

//         if (wordCountA == 0) {
//             response.setChangePercentage(0);
//         } else {
//             response.setChangePercentage((delta * 100.0) / wordCountA);
//         }

//         return response;
//     }
// }

package com.example.demo.service;

import com.example.demo.dto.VersionRequestDto;
import com.example.demo.dto.VersionResponseDto;
import com.example.demo.entity.Document;
import com.example.demo.entity.DocumentVersion;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.WorkspaceStatus;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.DocumentRepository;
import com.example.demo.repository.DocumentVersionRepository;
import com.example.demo.repository.SystemUserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class VersionService {

    private final DocumentVersionRepository versionRepository;
    private final DocumentRepository documentRepository;
    private final SystemUserRepository userRepository;
    private final AuditService auditService;

    public VersionService(DocumentVersionRepository versionRepository,
                          DocumentRepository documentRepository,
                          SystemUserRepository userRepository,
                          AuditService auditService) {
        this.versionRepository = versionRepository;
        this.documentRepository = documentRepository;
        this.userRepository = userRepository;
        this.auditService = auditService;
    }

    @Transactional
    public VersionResponseDto saveVersion(VersionRequestDto dto, String username) {
        Document doc = documentRepository.findById(dto.getDocumentId())
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + dto.getDocumentId()));

        List<DocumentVersion> versions = versionRepository.findByDocumentIdOrderByVersionNumberDesc(dto.getDocumentId());
        int nextVersionNumber = versions.isEmpty() ? 1 : versions.get(0).getVersionNumber() + 1;

        SystemUser author = userRepository.findByUsername(username).orElse(null);
        if (author == null && doc.getCreatedBy() != null) {
            author = doc.getCreatedBy();
        }
        if (author == null) {
            author = userRepository.findAll().stream().findFirst().orElse(null);
        }

        DocumentVersion version = DocumentVersion.builder()
                .document(doc)
                .versionNumber(nextVersionNumber)
                .contentDelta(dto.getContentDelta())
                .commitMessage(dto.getCommitMessage())
                .author(author)
                .authorUsername(author != null ? author.getUsername() : username)
                .build();

        version = versionRepository.save(version);

        auditService.log(username, "VERSION_SAVED", "DocumentVersion", version.getId(),
                "Saved version v" + nextVersionNumber + " for document: " + doc.getTitle());

        return mapToDto(version);
    }

    @Transactional
    public VersionResponseDto saveDraftVersion(VersionRequestDto dto, String username) {
        return saveVersion(dto, username);
    }

    @Transactional(readOnly = true)
    public List<VersionResponseDto> getVersionsByDocument(Long documentId) {
        return versionRepository.findByDocumentIdOrderByVersionNumberDesc(documentId)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<VersionResponseDto> getVersionHistory(Long documentId) {
        return getVersionsByDocument(documentId);
    }

    @Transactional(readOnly = true)
    public VersionResponseDto getVersionById(Long id) {
        DocumentVersion v = versionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Version not found with id: " + id));
        return mapToDto(v);
    }

    @Transactional(readOnly = true)
    public Map<String, Object> compareVersions(Long docId, Integer v1Num, Integer v2Num) {
        DocumentVersion v1 = versionRepository.findByDocumentIdAndVersionNumber(docId, v1Num)
                .orElseThrow(() -> new ResourceNotFoundException("Version v" + v1Num + " not found"));
        DocumentVersion v2 = versionRepository.findByDocumentIdAndVersionNumber(docId, v2Num)
                .orElseThrow(() -> new ResourceNotFoundException("Version v" + v2Num + " not found"));

        String text1 = v1.getContentDelta() != null ? v1.getContentDelta().trim() : "";
        String text2 = v2.getContentDelta() != null ? v2.getContentDelta().trim() : "";

        int count1 = text1.isEmpty() ? 0 : text1.split("\\s+").length;
        int count2 = text2.isEmpty() ? 0 : text2.split("\\s+").length;

        int delta = count2 - count1;
        double percentage = count1 == 0 ? (count2 > 0 ? 100.0 : 0.0) : ((double) delta / count1) * 100.0;

        Map<String, Object> result = new HashMap<>();
        result.put("wordCountA", count1);
        result.put("wordCountB", count2);
        result.put("wordCountDelta", delta);
        result.put("changePercentage", Math.round(percentage * 10.0) / 10.0);
        return result;
    }

    private VersionResponseDto mapToDto(DocumentVersion v) {
        return VersionResponseDto.builder()
                .id(v.getId())
                .documentId(v.getDocument().getId())
                .versionNumber(v.getVersionNumber())
                .contentDelta(v.getContentDelta())
                .commitMessage(v.getCommitMessage())
                .authorUsername(v.getAuthorUsername())
                .versionStatus(WorkspaceStatus.ACTIVE)
                .reviewDecision((String) null)
                .reviewerUsername(null)
                .createdAt(v.getCreatedAt())
                .build();
    }
}