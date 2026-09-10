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
    private final DocumentVersionRepository documentVersionRepository;
    private final ReviewCycleRepository reviewCycleRepository;
    private final WorkspaceMemberRepository workspaceMemberRepository;
    private final AuditService auditService;

    public DocumentService(
            DocumentRepository documentRepository,
            WorkspaceRepository workspaceRepository,
            SystemUserRepository systemUserRepository,
            DocumentVersionRepository documentVersionRepository,
            ReviewCycleRepository reviewCycleRepository,
            WorkspaceMemberRepository workspaceMemberRepository,
            AuditService auditService) {

        this.documentRepository = documentRepository;
        this.workspaceRepository = workspaceRepository;
        this.systemUserRepository = systemUserRepository;
        this.documentVersionRepository = documentVersionRepository;
        this.reviewCycleRepository = reviewCycleRepository;
        this.workspaceMemberRepository = workspaceMemberRepository;
        this.auditService = auditService;
    }

    // =========================================================
    // GET ALL DOCUMENTS
    // =========================================================

    @Transactional(readOnly = true)
    public List<DocumentResponseDto> getAllDocuments(Long workspaceId) {

        List<Document> documents = (workspaceId == null)
                ? documentRepository.findAll()
                : documentRepository.findByWorkspaceId(workspaceId);

        return documents.stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    // =========================================================
    // GET DOCUMENT BY ID
    // =========================================================

    @Transactional(readOnly = true)
    public DocumentResponseDto getDocumentById(Long id) {

        Document document = documentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Document not found"));

        return mapToDto(document);
    }

    // =========================================================
    // CREATE DOCUMENT
    // =========================================================

    public DocumentResponseDto createDocument(
            DocumentRequestDto dto,
            String username) {

        Workspace workspace = workspaceRepository.findById(dto.getWorkspaceId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Workspace not found"));

        SystemUser creator = systemUserRepository.findByUsername(username)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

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

        documentVersionRepository.save(version);

        auditService.log(
                username,
                "DOCUMENT_CREATED",
                "Document",
                document.getId(),
                "Created document " + document.getTitle()
        );

        return mapToDto(document);
    }

    // =========================================================
    // UPDATE DOCUMENT
    // =========================================================

    public DocumentResponseDto updateDocument(
            Long documentId,
            DocumentRequestDto dto,
            String username) {

        Document document = documentRepository.findById(documentId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Document not found"));

        SystemUser user = systemUserRepository.findByUsername(username)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        if (!document.getCreatedBy().getId().equals(user.getId())
                && user.getRole() != UserRole.PROJECT_DIRECTOR) {

            throw new RuntimeException("You cannot edit this document.");
        }

        Workspace workspace = workspaceRepository.findById(dto.getWorkspaceId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Workspace not found"));

        document.setTitle(dto.getTitle());
        document.setWorkspace(workspace);
        document.setLastModifiedBy(user);

        documentRepository.save(document);

        int nextVersion =
                documentVersionRepository.countByDocument(document) + 1;

        DocumentVersion version = DocumentVersion.builder()
                .document(document)
                .versionNumber(nextVersion)
                .commitMessage("Updated Draft")
                .contentDelta(dto.getDescription())
                .author(user)
                .authorUsername(user.getUsername())
                .versionStatus(VersionStatus.DRAFT)
                .build();

        documentVersionRepository.save(version);

        auditService.log(
                username,
                "DOCUMENT_UPDATED",
                "Document",
                document.getId(),
                "Updated document " + document.getTitle()
        );

        return mapToDto(document);
    }

    // =========================================================
    // DELETE DOCUMENT
    // =========================================================

    public void deleteDocument(Long documentId, String username) {

        Document document = documentRepository.findById(documentId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Document not found"));

        documentRepository.delete(document);

        auditService.log(
                username,
                "DOCUMENT_DELETED",
                "Document",
                documentId,
                "Deleted document " + document.getTitle()
        );
    }

        // =========================================================
    // SUBMIT FOR REVIEW
    // =========================================================

    public DocumentResponseDto submitForReview(
            Long documentId,
            String username) {

        Document document = documentRepository.findById(documentId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Document not found"));

        SystemUser creator = systemUserRepository.findByUsername(username)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        DocumentVersion latestVersion = documentVersionRepository
                .findTopByDocumentOrderByVersionNumberDesc(document)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Document version not found"));

        WorkspaceMember reviewer = workspaceMemberRepository
                .findByWorkspaceAndMemberRole(
                        document.getWorkspace(),
                        MemberRole.REVIEWER)
                .stream()
                .findFirst()
                .orElseThrow(() ->
                        new RuntimeException("No reviewer assigned to workspace."));

        latestVersion.setVersionStatus(VersionStatus.SUBMITTED);
        documentVersionRepository.save(latestVersion);

        document.setCurrentStatus(DocumentStatus.IN_REVIEW);
        document.setLastModifiedBy(creator);
        documentRepository.save(document);

        ReviewCycle cycle = ReviewCycle.builder()
                .version(latestVersion)
                .assignedReviewer(reviewer.getUser())
                .decision(ReviewDecision.PENDING)
                .build();

        reviewCycleRepository.save(cycle);

        auditService.log(
                username,
                "DOCUMENT_SUBMITTED",
                "Document",
                document.getId(),
                "Submitted document for review"
        );

        return mapToDto(document);
    }

    // =========================================================
    // RETRACT REVIEW SUBMISSION
    // =========================================================

    public DocumentResponseDto retractSubmission(
            Long documentId,
            String username) {

        Document document = documentRepository.findById(documentId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Document not found"));

        SystemUser creator = systemUserRepository.findByUsername(username)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        document.setCurrentStatus(DocumentStatus.DRAFT);
        document.setLastModifiedBy(creator);

        documentRepository.save(document);

        DocumentVersion latestVersion = documentVersionRepository
                .findTopByDocumentOrderByVersionNumberDesc(document)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Version not found"));

        latestVersion.setVersionStatus(VersionStatus.DRAFT);
        documentVersionRepository.save(latestVersion);

        auditService.log(
                username,
                "DOCUMENT_RETRACTED",
                "Document",
                document.getId(),
                "Retracted review submission"
        );

        return mapToDto(document);
    }

    // =========================================================
    // ARCHIVE DOCUMENT
    // =========================================================

    public DocumentResponseDto archiveDocument(
            Long documentId,
            String username) {

        Document document = documentRepository.findById(documentId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Document not found"));

        SystemUser director = systemUserRepository.findByUsername(username)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        document.setCurrentStatus(DocumentStatus.ARCHIVED);
        document.setLastModifiedBy(director);

        documentRepository.save(document);

        auditService.log(
                username,
                "DOCUMENT_ARCHIVED",
                "Document",
                document.getId(),
                "Archived document " + document.getTitle()
        );

        return mapToDto(document);
    }

    // =========================================================
    // DTO MAPPER
    // =========================================================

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
                .updatedTime(document.getUpdatedAt())
                .build();
    }
}