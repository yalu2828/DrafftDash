package com.example.demo.service;

import com.example.demo.dto.DocumentRequestDto;
import com.example.demo.dto.DocumentResponseDto;
import com.example.demo.entity.*;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.*;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class DocumentService {

    private final DocumentRepository documentRepository;
    private final WorkspaceRepository workspaceRepository;
    private final SystemUserRepository systemUserRepository;
    private final DocumentVersionRepository versionRepository;
    private final ReviewCycleRepository reviewCycleRepository;
    private final WorkspaceMemberRepository workspaceMemberRepository;
    private final AuditService auditService;

    public DocumentService(
            DocumentRepository documentRepository,
            WorkspaceRepository workspaceRepository,
            SystemUserRepository systemUserRepository,
            DocumentVersionRepository versionRepository,
            ReviewCycleRepository reviewCycleRepository,
            WorkspaceMemberRepository workspaceMemberRepository,
            AuditService auditService) {

        this.documentRepository = documentRepository;
        this.workspaceRepository = workspaceRepository;
        this.systemUserRepository = systemUserRepository;
        this.versionRepository = versionRepository;
        this.reviewCycleRepository = reviewCycleRepository;
        this.workspaceMemberRepository = workspaceMemberRepository;
        this.auditService = auditService;
    }

    // =====================================================
    // GET ALL DOCUMENTS
    // =====================================================

    @Transactional(readOnly = true)
    public List<DocumentResponseDto> getDocuments(Long workspaceId, String username) {

        SystemUser user = systemUserRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        List<Document> docs;

        switch (user.getRole()) {

            case PROJECT_DIRECTOR -> {
                docs = workspaceId == null
                        ? documentRepository.findAll()
                        : documentRepository.findByWorkspaceId(workspaceId);
            }

            case CONTENT_CREATOR -> docs = documentRepository.findByCreatedBy(user);

            case QUALITY_REVIEWER -> docs =
                    documentRepository.findByCurrentStatus(DocumentStatus.IN_REVIEW);

            case GUEST_OBSERVER -> docs =
                    documentRepository.findByCurrentStatus(DocumentStatus.APPROVED);

            default -> docs = List.of();
        }

        return docs.stream().map(this::mapToDto).collect(Collectors.toList());
    }

    // =====================================================
    // GET DOCUMENT BY ID
    // =====================================================

    @Transactional(readOnly = true)
    public DocumentResponseDto getById(Long id, String username) {

        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

        SystemUser user = systemUserRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (user.getRole() == UserRole.CONTENT_CREATOR &&
                !doc.getCreatedBy().getId().equals(user.getId())) {
            throw new RuntimeException("Access denied.");
        }

        if (user.getRole() == UserRole.GUEST_OBSERVER &&
                doc.getCurrentStatus() != DocumentStatus.APPROVED) {
            throw new RuntimeException("Guests can only view approved documents.");
        }

        return mapToDto(doc);
    }

    // =====================================================
    // CREATE DOCUMENT
    // =====================================================

    public DocumentResponseDto createDocument(DocumentRequestDto dto, String username) {

        Workspace workspace = workspaceRepository.findById(dto.getWorkspaceId())
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found"));

        SystemUser creator = systemUserRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Document document = Document.builder()
                .title(dto.getTitle())
                .workspace(workspace)
                .createdBy(creator)
                .lastModifiedBy(creator)
                .currentStatus(DocumentStatus.DRAFT)
                .build();

        document = documentRepository.save(document);

        DocumentVersion version = DocumentVersion.builder()
                .document(document)
                .versionNumber(1)
                .commitMessage("Initial Draft")
                .contentDelta(dto.getDescription())
                .author(creator)
                .authorUsername(creator.getUsername())
                .versionStatus(VersionStatus.DRAFT)
                .build();

        versionRepository.save(version);

        auditService.log(username,
                "DOCUMENT_CREATED",
                "Document",
                document.getId(),
                "Created " + document.getTitle());

        return mapToDto(document);
    }

    // =====================================================
    // UPDATE DOCUMENT
    // =====================================================

    public DocumentResponseDto updateDocument(Long id,
                                              DocumentRequestDto dto,
                                              String username) {

        Document document = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

        SystemUser creator = systemUserRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (!document.getCreatedBy().getId().equals(creator.getId())) {
            throw new RuntimeException("Only creator can edit.");
        }

        Workspace workspace = workspaceRepository.findById(dto.getWorkspaceId())
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found"));

        document.setTitle(dto.getTitle());
        document.setWorkspace(workspace);
        document.setLastModifiedBy(creator);

        documentRepository.save(document);

        Integer nextVersion = versionRepository.countByDocument(document) + 1;

        DocumentVersion version = DocumentVersion.builder()
                .document(document)
                .versionNumber(nextVersion)
                .commitMessage("Document Updated")
                .contentDelta(dto.getDescription())
                .author(creator)
                .authorUsername(creator.getUsername())
                .versionStatus(VersionStatus.DRAFT)
                .build();

        versionRepository.save(version);

        auditService.log(username,
                "DOCUMENT_UPDATED",
                "Document",
                document.getId(),
                "Updated " + document.getTitle());

        return mapToDto(document);
    }

    // =====================================================
    // SUBMIT FOR REVIEW
    // =====================================================

    public DocumentResponseDto submitForReview(Long id, String username) {

        Document document = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

        SystemUser creator = systemUserRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (!document.getCreatedBy().getId().equals(creator.getId())) {
            throw new RuntimeException("Only creator can submit.");
        }

        DocumentVersion latest = versionRepository
                .findTopByDocumentOrderByVersionNumberDesc(document)
                .orElseThrow(() -> new ResourceNotFoundException("Version not found"));

        WorkspaceMember reviewer = workspaceMemberRepository
                .findByWorkspaceAndMemberRole(document.getWorkspace(), MemberRole.REVIEWER)
                .stream()
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Reviewer not assigned."));

        document.setCurrentStatus(DocumentStatus.IN_REVIEW);
        document.setLastModifiedBy(creator);
        documentRepository.save(document);

        latest.setVersionStatus(VersionStatus.SUBMITTED);
        versionRepository.save(latest);

        ReviewCycle cycle = ReviewCycle.builder()
                .version(latest)
                .assignedReviewer(reviewer.getUser())
                .decision(ReviewDecision.PENDING)
                .build();

        reviewCycleRepository.save(cycle);

        auditService.log(username,
                "DOCUMENT_SUBMITTED",
                "Document",
                document.getId(),
                "Submitted for review");

        return mapToDto(document);
    }

    // =====================================================
    // RETRACT REVIEW
    // =====================================================

    public DocumentResponseDto retractSubmission(Long id, String username) {

        Document document = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

        SystemUser creator = systemUserRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        document.setCurrentStatus(DocumentStatus.DRAFT);
        document.setLastModifiedBy(creator);

        documentRepository.save(document);

        auditService.log(username,
                "DOCUMENT_RETRACTED",
                "Document",
                document.getId(),
                "Retracted review submission");

        return mapToDto(document);
    }

    // =====================================================
    // ARCHIVE
    // =====================================================

    public DocumentResponseDto archiveDocument(Long id, String username) {

        Document document = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

        SystemUser user = systemUserRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        document.setCurrentStatus(DocumentStatus.ARCHIVED);
        document.setLastModifiedBy(user);

        documentRepository.save(document);

        auditService.log(username,
                "DOCUMENT_ARCHIVED",
                "Document",
                document.getId(),
                "Archived document");

        return mapToDto(document);
    }

    // =====================================================
    // DELETE
    // =====================================================

    public void deleteDocument(Long id, String username) {

        Document document = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

        documentRepository.delete(document);

        auditService.log(username,
                "DOCUMENT_DELETED",
                "Document",
                id,
                "Deleted document");
    }

    // =====================================================
    // DTO MAPPER
    // =====================================================

    private DocumentResponseDto mapToDto(Document document) {

        return DocumentResponseDto.builder()
                .id(document.getId())
                .title(document.getTitle())
                .workspaceId(document.getWorkspace().getId())
                .workspaceName(document.getWorkspace().getName())
                .currentStatus(document.getCurrentStatus())
                .createdByUsername(document.getCreatedBy().getUsername())
                .lastModifiedByUsername(
                        document.getLastModifiedBy() != null
                                ? document.getLastModifiedBy().getUsername()
                                : null
                )
                .createdAt(document.getCreatedAt())
                .updatedAt(document.getUpdatedAt())
                .build();
    }
}