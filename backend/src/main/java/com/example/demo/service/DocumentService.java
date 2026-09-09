package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.dto.DocumentRequestDto;
import com.example.demo.dto.DocumentResponseDto;
import com.example.demo.entity.Document;
import com.example.demo.entity.DocumentStatus;
import com.example.demo.entity.DocumentVersion;
import com.example.demo.entity.MemberRole;
import com.example.demo.entity.ReviewCycle;
import com.example.demo.entity.ReviewDecision;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.Workspace;
import com.example.demo.entity.WorkspaceMember;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.DocumentRepository;
import com.example.demo.repository.DocumentVersionRepository;
import com.example.demo.repository.ReviewCycleRepository;
import com.example.demo.repository.SystemUserRepository;
import com.example.demo.repository.WorkspaceMemberRepository;
import com.example.demo.repository.WorkspaceRepository;

@Service
public class DocumentService {

    @Autowired
    DocumentRepository documentRepository;

    @Autowired
    DocumentVersionRepository documentVersionRepository;

    @Autowired 
    SystemUserRepository systemUserRepository;

    @Autowired
    WorkspaceRepository workspaceRepository;

    @Autowired
    WorkspaceMemberRepository workspaceMemberRepository;

    @Autowired 
    ReviewCycleRepository reviewCycleRepository;
    
    // @Transactional
    @Transactional
    public List<DocumentResponseDto> getDocuments(Long workspaceId) throws ResourceNotFoundException {
    
        List<Document> documents;
    
        Workspace workspace = null;
    
        if (workspaceId != null) {
            workspace = workspaceRepository.findById(workspaceId)
                    .orElseThrow(() -> new ResourceNotFoundException("Workspace not found"));
    
            documents = documentRepository.findByWorkspace(workspace);
        } else {
            documents = documentRepository.findAll();
        }
    
        List<DocumentResponseDto> documentResponseDtos = new ArrayList<>();
    
        for (Document document : documents) {
    
            DocumentResponseDto dto = new DocumentResponseDto();
    
            dto.setId(document.getId());
            dto.setTitle(document.getTitle());
            dto.setCurrentStatus(document.getCurrentStatus());
            dto.setCreatedAt(document.getCreatedAt());
            dto.setUpdatedTime(document.getUpdatedAt());
    
            if (document.getWorkspace() != null) {
                dto.setWorkspaceName(document.getWorkspace().getName());
                dto.setWorkspaceId(document.getWorkspace().getId());
            }
    
            if (document.getCreatedBy() != null) {
                dto.setCreatedByUsername(document.getCreatedBy().getUsername());
            }
    
            if (document.getLastModifiedBy() != null) {
                dto.setCreatedByUsername(document.getLastModifiedBy().getUsername());
            }
    
            documentResponseDtos.add(dto);
        }
    
        return documentResponseDtos;
    }
    
    public DocumentResponseDto getById(Long docId) throws ResourceNotFoundException
    {
        Document document=documentRepository.findById(docId).orElseThrow(()-> new ResourceNotFoundException(("Document Not found")));

        DocumentResponseDto dto=new DocumentResponseDto();

        dto.setId(document.getId());
        dto.setWorkspaceName(document.getWorkspace().getName());
        dto.setWorkspaceId(document.getWorkspace().getId());
        dto.setTitle(document.getTitle());
        dto.setCurrentStatus(document.getCurrentStatus());
        dto.setCreatedAt(document.getCreatedAt());
        dto.setUpdatedTime(document.getUpdatedAt());
        dto.setCreatedByUsername(document.getCreatedBy().getUsername());
        if(document.getLastModifiedBy()!=null)
        {
            dto.setLastModifiedByUsername(document.getLastModifiedBy().getUsername());
        }

        return dto;
    }

    public DocumentResponseDto createDocument(DocumentRequestDto dto,String username) throws ResourceNotFoundException
    {
         Workspace workspace=workspaceRepository.findById(dto.getWorkspaceId()).orElseThrow(()-> new ResourceNotFoundException("Workspace not found"));

         SystemUser systemUser=systemUserRepository.findByUsername(username).orElseThrow(()->new ResourceNotFoundException("User not found"));

         Document document=new Document();

         document.setTitle(dto.getTitle());
         document.setWorkspace(workspace);
         document.setCreatedBy(systemUser);
         document.setLastModifiedBy(systemUser);
         document.setCurrentStatus(DocumentStatus.DRAFT);

         document=documentRepository.save(document);

         DocumentResponseDto documentResponseDto=new DocumentResponseDto();

         documentResponseDto.setId(document.getId());
         documentResponseDto.setCreatedAt(document.getCreatedAt());
         documentResponseDto.setCreatedByUsername(systemUser.getUsername());
         documentResponseDto.setLastModifiedByUsername(systemUser.getUsername());
         documentResponseDto.setWorkspaceId(workspace.getId());
         documentResponseDto.setWorkspaceName(workspace.getName());
         documentResponseDto.setUpdatedTime(document.getUpdatedAt());
         documentResponseDto.setTitle(document.getTitle());
         documentResponseDto.setCurrentStatus(document.getCurrentStatus());

         return documentResponseDto;
    }
    
    public DocumentResponseDto updateDocument(Long docId,DocumentRequestDto dto,String username) throws ResourceNotFoundException
    {
        Document document=documentRepository.findById(docId).orElseThrow(()-> new ResourceNotFoundException("Document Not found"));

        SystemUser systemUser=systemUserRepository.findByUsername(username).orElseThrow(()->new ResourceNotFoundException("User not found"));

        Workspace workspace=workspaceRepository.findById(dto.getWorkspaceId()).orElseThrow(()-> new ResourceNotFoundException("Workspace not found"));
         
        document.setTitle(dto.getTitle());
        document.setWorkspace(workspace);
        document.setLastModifiedBy(systemUser);

        document=documentRepository.save(document);

        DocumentResponseDto dto2=new DocumentResponseDto();

        dto2.setId(document.getId());
        dto2.setWorkspaceName(workspace.getName());
        dto2.setWorkspaceId(workspace.getId());
        dto2.setTitle(document.getTitle());
        dto2.setCurrentStatus(document.getCurrentStatus());
        dto2.setCreatedAt(document.getCreatedAt());
        dto2.setUpdatedTime(document.getUpdatedAt());
        dto2.setCreatedByUsername(document.getCreatedBy().getUsername());
        if(document.getLastModifiedBy()!=null)
        {
            dto2.setLastModifiedByUsername(document.getLastModifiedBy().getUsername());
        }

        return dto2;
    }


    public DocumentResponseDto submitForReview(Long docId,String username) throws ResourceNotFoundException
    {
        Document document=documentRepository.findById(docId).orElseThrow(()->new ResourceNotFoundException("Document Not found"));

        if(document.getCurrentStatus()!= DocumentStatus.DRAFT)
        {
            throw new RuntimeException("Only draft document can be reviewed");
        }

        document.setCurrentStatus(DocumentStatus.IN_REVIEW);

        document=documentRepository.save(document);

        // Find the latest version of this document
DocumentVersion latestVersion = documentVersionRepository
        .findTopByDocumentOrderByVersionNumberDesc(document)
        .orElseThrow(() ->
                new ResourceNotFoundException("No version found for this document"));

// Find the reviewer in the workspace
        List<WorkspaceMember> reviewers = workspaceMemberRepository.findByWorkspaceAndMemberRole(document.getWorkspace(), MemberRole.REVIEWER);
        
        if (reviewers.isEmpty()) {
            throw new ResourceNotFoundException("No reviewer assigned to this workspace");
        }
        
        // Take the first reviewer
        SystemUser reviewer = reviewers.get(0).getUser();
        
        // Create ReviewCycle
        ReviewCycle review = new ReviewCycle();
        
        review.setVersion(latestVersion);
        review.setAssignedReviewer(reviewer);
        review.setDecision(ReviewDecision.PENDING);

        if (reviewCycleRepository.findByVersion(latestVersion).isPresent()) {
    throw new RuntimeException("Review already exists for this version");
}
        
        reviewCycleRepository.save(review);
        
        
        DocumentResponseDto dto=new DocumentResponseDto();

        dto.setId(document.getId());
        dto.setWorkspaceName(document.getWorkspace().getName());
        dto.setWorkspaceId(document.getWorkspace().getId());
        dto.setTitle(document.getTitle());
        dto.setCurrentStatus(document.getCurrentStatus());
        dto.setCreatedAt(document.getCreatedAt());
        dto.setUpdatedTime(document.getUpdatedAt());
        dto.setCreatedByUsername(document.getCreatedBy().getUsername());
        if(document.getLastModifiedBy()!=null)
        {
            dto.setLastModifiedByUsername(document.getLastModifiedBy().getUsername());
        }

        return dto;
    }

    public DocumentResponseDto retractSubmission(Long docId,String username) throws ResourceNotFoundException
    {
        Document document=documentRepository.findById(docId).orElseThrow(()->new ResourceNotFoundException("Document not found"));

        if(document.getCurrentStatus()!= DocumentStatus.IN_REVIEW)
        {
            throw new RuntimeException("Only reviewd document can be retracted");
        }

        document.setCurrentStatus(DocumentStatus.DRAFT);

        document=documentRepository.save(document);

        
        DocumentResponseDto dto=new DocumentResponseDto();

        dto.setId(document.getId());
        dto.setWorkspaceName(document.getWorkspace().getName());
        dto.setWorkspaceId(document.getWorkspace().getId());
        dto.setTitle(document.getTitle());
        dto.setCurrentStatus(document.getCurrentStatus());
        dto.setCreatedAt(document.getCreatedAt());
        dto.setUpdatedTime(document.getUpdatedAt());
        dto.setCreatedByUsername(document.getCreatedBy().getUsername());
        if(document.getLastModifiedBy()!=null)
        {
            dto.setLastModifiedByUsername(document.getLastModifiedBy().getUsername());
        }

        return dto;

    }

    public void archiveDocument(Long docId,String username) throws ResourceNotFoundException
    {
        Document document=documentRepository.findById(docId).orElseThrow(()->new ResourceNotFoundException("Document not found"));

        if(document.getCurrentStatus()== DocumentStatus.ARCHIVED)
        {
            throw new RuntimeException("Document is archived already");
        }

        document.setCurrentStatus(DocumentStatus.ARCHIVED);

        document=documentRepository.save(document);

        
        DocumentResponseDto dto=new DocumentResponseDto();

        dto.setId(document.getId());
        dto.setWorkspaceName(document.getWorkspace().getName());
        dto.setWorkspaceId(document.getWorkspace().getId());
        dto.setTitle(document.getTitle());
        dto.setCurrentStatus(document.getCurrentStatus());
        dto.setCreatedAt(document.getCreatedAt());
        dto.setUpdatedTime(document.getUpdatedAt());
        dto.setCreatedByUsername(document.getCreatedBy().getUsername());
        if(document.getLastModifiedBy()!=null)
        {
            dto.setLastModifiedByUsername(document.getLastModifiedBy().getUsername());
        }

    }

    public void deleteDocument(Long id,String username) throws ResourceNotFoundException
    {
        Document document=documentRepository.findById(id).orElseThrow(()-> new ResourceNotFoundException("Document not found"));

        documentRepository.delete(document);
    }

    public Object retractReview(Long id, String username) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'retractReview'");
    }


}
