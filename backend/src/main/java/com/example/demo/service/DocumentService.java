package com.example.demo.service;

import com.example.demo.dto.DocumentRequestDto;
import com.example.demo.dto.DocumentResponseDto;
import com.example.demo.entity.*;
import com.example.demo.exception.BusinessValidationException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DocumentService {

    private final DocumentRepository documentRepository;
    private final DocumentVersionRepository versionRepository;
    private final WorkspaceRepository workspaceRepository;
    private final WorkspaceMemberRepository memberRepository;
    private final SystemUserRepository userRepository;
    private final ReviewCycleRepository reviewCycleRepository;
    private final AuditLogService auditLogService;

    public List<DocumentResponseDto> getDocuments(Long workspaceId) {
        List<Document> docs = (workspaceId != null)
                ? documentRepository.findByWorkspaceId(workspaceId)
                : documentRepository.findAll();
        return docs.stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public DocumentResponseDto getById(Long docId) {
        Document doc = documentRepository.findById(docId)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found: " + docId));
        return mapToDto(doc);
    }

    @Transactional
    public DocumentResponseDto createDocument(DocumentRequestDto dto, String username) {
        SystemUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));
        Workspace ws = workspaceRepository.findById(dto.getWorkspaceId())
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found: " + dto.getWorkspaceId()));

        if (ws.getStatus() != WorkspaceStatus.ACTIVE) {
            throw new BusinessValidationException("Cannot create document in an inactive workspace");
        }

        if (!memberRepository.existsByWorkspaceAndUser(ws, user)) {
            memberRepository.save(WorkspaceMember.builder()
                    .workspace(ws)
                    .user(user)
                    .memberRole(MemberRole.CREATOR)
                    .build());
        }

        Document doc = Document.builder()
                .title(dto.getTitle())
                .workspace(ws)
                .createdBy(user)
                .lastModifiedBy(user)
                .currentStatus(DocumentStatus.DRAFT)
                .build();

        doc = documentRepository.save(doc);
        auditLogService.recordAction(user.getId(), AuditActionType.DOCUMENT_CREATED, "Document", doc.getId(),
                "Created document: " + doc.getTitle());

        return mapToDto(doc);
    }

    @Transactional
    public DocumentResponseDto updateDocument(Long docId, DocumentRequestDto dto, String username) {
        Document doc = documentRepository.findById(docId)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found: " + docId));
        SystemUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        if (!doc.getCreatedBy().getUsername().equals(username)) {
            throw new BusinessValidationException("Only the document creator can update document details");
        }

        doc.setTitle(dto.getTitle());
        doc.setLastModifiedBy(user);
        doc = documentRepository.save(doc);

        return mapToDto(doc);
    }

    @Transactional
    public DocumentResponseDto submitForReview(Long docId, String username) {
        Document doc = documentRepository.findById(docId)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found: " + docId));

        if (doc.getCurrentStatus() != DocumentStatus.DRAFT) {
            throw new BusinessValidationException("Only documents in DRAFT status can be submitted for review");
        }

        DocumentVersion latestVersion = versionRepository.findTopByDocumentOrderByVersionNumberDesc(doc)
                .orElseThrow(() -> new BusinessValidationException("Cannot submit a document with no versions"));

        List<SystemUser> reviewers = userRepository.findByRole(UserRole.QUALITY_REVIEWER);
        if (reviewers.isEmpty()) {
            throw new BusinessValidationException("No quality reviewers are available in the system");
        }
        SystemUser assignedReviewer = reviewers.get(0);

        doc.setCurrentStatus(DocumentStatus.IN_REVIEW);
        latestVersion.setVersionStatus(VersionStatus.SUBMITTED);
        versionRepository.save(latestVersion);

        ReviewCycle cycle = ReviewCycle.builder()
                .version(latestVersion)
                .assignedReviewer(assignedReviewer)
                .decision(ReviewDecision.PENDING)
                .build();
        reviewCycleRepository.save(cycle);

        Document savedDoc = documentRepository.save(doc);
        auditLogService.recordAction(doc.getCreatedBy().getId(), AuditActionType.VERSION_SUBMITTED, "Document", doc.getId(),
                "Submitted version " + latestVersion.getVersionNumber() + " for review");

        return mapToDto(savedDoc);
    }

    @Transactional
    public DocumentResponseDto retractSubmission(Long docId, String username) {
        Document doc = documentRepository.findById(docId)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found: " + docId));

        if (doc.getCurrentStatus() != DocumentStatus.IN_REVIEW) {
            throw new BusinessValidationException("Document is not currently under review");
        }

        if (!doc.getCreatedBy().getUsername().equals(username)) {
            throw new BusinessValidationException("Only the creator can retract a submission");
        }

        DocumentVersion latestVersion = versionRepository.findTopByDocumentOrderByVersionNumberDesc(doc)
                .orElseThrow(() -> new BusinessValidationException("No version found"));

        ReviewCycle cycle = reviewCycleRepository.findByVersion(latestVersion)
                .orElseThrow(() -> new BusinessValidationException("Review cycle not found"));

        if (cycle.getDecision() != ReviewDecision.PENDING) {
            throw new BusinessValidationException("Review decision has already been concluded");
        }

        reviewCycleRepository.delete(cycle);
        latestVersion.setVersionStatus(VersionStatus.DRAFT);
        versionRepository.save(latestVersion);

        doc.setCurrentStatus(DocumentStatus.DRAFT);
        Document savedDoc = documentRepository.save(doc);

        auditLogService.recordAction(doc.getCreatedBy().getId(), AuditActionType.VERSION_RETRACTED, "Document", doc.getId(),
                "Retracted submission for version " + latestVersion.getVersionNumber());

        return mapToDto(savedDoc);
    }

    @Transactional
    public void archiveDocument(Long docId, String username) {
        Document doc = documentRepository.findById(docId)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found: " + docId));

        if (doc.getCurrentStatus() != DocumentStatus.APPROVED && doc.getCurrentStatus() != DocumentStatus.REJECTED) {
            throw new BusinessValidationException("Only APPROVED or REJECTED documents can be archived");
        }

        doc.setCurrentStatus(DocumentStatus.ARCHIVED);
        documentRepository.save(doc);
    }

    @Transactional
    public void deleteDocument(Long id, String username) {
        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found: " + id));
        SystemUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        if (!doc.getCreatedBy().getUsername().equals(username) && user.getRole() != UserRole.PROJECT_DIRECTOR) {
            throw new BusinessValidationException("Unauthorized to delete this document");
        }

        documentRepository.delete(doc);
    }

    private DocumentResponseDto mapToDto(Document doc) {
        return DocumentResponseDto.builder()
                .id(doc.getId())
                .title(doc.getTitle())
                .workspaceId(doc.getWorkspace() != null ? doc.getWorkspace().getId() : null)
                .workspaceName(doc.getWorkspace() != null ? doc.getWorkspace().getName() : null)
                .currentStatus(doc.getCurrentStatus())
                .createdByUsername(doc.getCreatedBy() != null ? doc.getCreatedBy().getUsername() : null)
                .lastModifiedByUsername(doc.getLastModifiedBy() != null ? doc.getLastModifiedBy().getUsername() : null)
                .createdAt(doc.getCreatedAt())
                .updatedAt(doc.getUpdatedAt())
                .build();
    }
}