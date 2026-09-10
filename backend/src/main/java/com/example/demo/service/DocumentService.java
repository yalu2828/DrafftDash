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
    private final WorkspaceRepository workspaceRepository;
    private final WorkspaceMemberRepository memberRepository;
    private final SystemUserRepository userRepository;
    private final DocumentVersionRepository versionRepository;
    private final ReviewCycleRepository reviewCycleRepository;
    private final AuditLogService auditLogService;

    public List<DocumentResponseDto> getDocuments(Long workspaceId) {
        if (workspaceId != null) {
            Workspace ws = workspaceRepository.findById(workspaceId)
                    .orElseThrow(() -> new ResourceNotFoundException("Workspace not found: " + workspaceId));
            return documentRepository.findByWorkspace(ws).stream().map(this::mapToDto).collect(Collectors.toList());
        }
        return documentRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public DocumentResponseDto getById(Long id) {
        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));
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

        // Auto-enroll user in workspace if not already present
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
    public DocumentResponseDto updateDocument(Long id, DocumentRequestDto dto, String username) {
        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));
        SystemUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        if (doc.getCurrentStatus() == DocumentStatus.ARCHIVED) {
            throw new BusinessValidationException("Cannot edit an ARCHIVED document");
        }

        if (doc.getCurrentStatus() == DocumentStatus.IN_REVIEW) {
            throw new BusinessValidationException("Cannot edit document while it is currently IN_REVIEW");
        }

        doc.setTitle(dto.getTitle());
        doc.setLastModifiedBy(user);
        doc = documentRepository.save(doc);

        auditLogService.recordAction(user.getId(), AuditActionType.DOCUMENT_MODIFIED, "Document", doc.getId(),
                "Updated document title to: " + doc.getTitle());

        return mapToDto(doc);
    }

    @Transactional
    public DocumentResponseDto submitForReview(Long id, String username) {
        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));
        SystemUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        if (doc.getCurrentStatus() != DocumentStatus.DRAFT) {
            throw new BusinessValidationException("Only documents in DRAFT status can be submitted for review");
        }

        // Fetch latest version or automatically create v1 so review cycle has a target version
        List<DocumentVersion> versions = versionRepository.findByDocumentOrderByVersionNumberDesc(doc);
        DocumentVersion targetVersion;
        if (versions.isEmpty()) {
            targetVersion = versionRepository.save(DocumentVersion.builder()
                    .document(doc)
                    .versionNumber(1)
                    .contentDelta("Initial version content for " + doc.getTitle())
                    .commitMessage("Initial version v1")
                    .versionStatus(VersionStatus.SUBMITTED)
                    .author(user)
                    .build());
        } else {
            targetVersion = versions.get(0);
            targetVersion.setVersionStatus(VersionStatus.SUBMITTED);
            versionRepository.save(targetVersion);
        }

        doc.setCurrentStatus(DocumentStatus.IN_REVIEW);
        doc.setLastModifiedBy(user);
        doc = documentRepository.save(doc);

        // Assign quality reviewer
        SystemUser reviewer = userRepository.findByRole(UserRole.QUALITY_REVIEWER).stream().findFirst()
                .orElse(user);

        ReviewCycle cycle = ReviewCycle.builder()
                .document(doc)
                .version(targetVersion)
                .assignedReviewer(reviewer)
                .decision(ReviewDecision.PENDING)
                .build();
        reviewCycleRepository.save(cycle);

        auditLogService.recordAction(user.getId(), AuditActionType.VERSION_SUBMITTED, "Document", doc.getId(),
                "Submitted document " + doc.getTitle() + " for review");

        return mapToDto(doc);
    }

    @Transactional
    public DocumentResponseDto retractSubmission(Long id, String username) {
        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));
        SystemUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        if (doc.getCurrentStatus() != DocumentStatus.IN_REVIEW) {
            throw new BusinessValidationException("Document is not currently submitted for review");
        }

        doc.setCurrentStatus(DocumentStatus.DRAFT);
        doc.setLastModifiedBy(user);
        doc = documentRepository.save(doc);

        List<DocumentVersion> versions = versionRepository.findByDocumentOrderByVersionNumberDesc(doc);
        if (!versions.isEmpty()) {
            DocumentVersion latest = versions.get(0);
            latest.setVersionStatus(VersionStatus.DRAFT);
            versionRepository.save(latest);
        }

        auditLogService.recordAction(user.getId(), AuditActionType.VERSION_RETRACTED, "Document", doc.getId(),
                "Retracted review submission for document " + doc.getTitle());

        return mapToDto(doc);
    }

    @Transactional
    public void deleteDocument(Long id, String username) {
        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));
        SystemUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        documentRepository.delete(doc);
        auditLogService.recordAction(user.getId(), AuditActionType.DOCUMENT_DELETED, "Document", id,
                "Deleted document " + doc.getTitle());
    }

    @Transactional
    public void archiveDocument(Long id, String username) {
        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));
        SystemUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        doc.setCurrentStatus(DocumentStatus.ARCHIVED);
        doc.setLastModifiedBy(user);
        documentRepository.save(doc);

        auditLogService.recordAction(user.getId(), AuditActionType.DOCUMENT_ARCHIVED, "Document", id,
                "Archived document " + doc.getTitle());
    }

    private DocumentResponseDto mapToDto(Document doc) {
        return DocumentResponseDto.builder()
                .id(doc.getId())
                .title(doc.getTitle())
                .workspaceId(doc.getWorkspace() != null ? doc.getWorkspace().getId() : null)
                .workspaceName(doc.getWorkspace() != null ? doc.getWorkspace().getName() : null)
                .createdByUsername(doc.getCreatedBy() != null ? doc.getCreatedBy().getUsername() : null)
                .currentStatus(doc.getCurrentStatus())
                .createdAt(doc.getCreatedAt())
                .updatedAt(doc.getUpdatedAt())
                .build();
    }
}