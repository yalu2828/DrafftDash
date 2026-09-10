// // package com.example.demo.service;

// // import java.util.ArrayList;
// // import java.util.List;

// // import org.springframework.beans.factory.annotation.Autowired;
// // import org.springframework.stereotype.Service;
// // import org.springframework.transaction.annotation.Transactional;

// // import com.example.demo.dto.DocumentRequestDto;
// // import com.example.demo.dto.DocumentResponseDto;
// // import com.example.demo.entity.Document;
// // import com.example.demo.entity.DocumentStatus;
// // import com.example.demo.entity.DocumentVersion;
// // import com.example.demo.entity.MemberRole;
// // import com.example.demo.entity.ReviewCycle;
// // import com.example.demo.entity.ReviewDecision;
// // import com.example.demo.entity.SystemUser;
// // import com.example.demo.entity.UserRole;
// // import com.example.demo.entity.VersionStatus;
// // import com.example.demo.entity.Workspace;
// // import com.example.demo.entity.WorkspaceMember;
// // import com.example.demo.exception.ResourceNotFoundException;
// // import com.example.demo.repository.DocumentRepository;
// // import com.example.demo.repository.DocumentVersionRepository;
// // import com.example.demo.repository.ReviewCycleRepository;
// // import com.example.demo.repository.SystemUserRepository;
// // import com.example.demo.repository.WorkspaceMemberRepository;
// // import com.example.demo.repository.WorkspaceRepository;

// // @Service
// // public class DocumentService {

// //     @Autowired
// //     DocumentRepository documentRepository;

// //     @Autowired
// //     DocumentVersionRepository documentVersionRepository;

// //     @Autowired 
// //     SystemUserRepository systemUserRepository;

// //     @Autowired
// //     WorkspaceRepository workspaceRepository;

// //     @Autowired
// //     WorkspaceMemberRepository workspaceMemberRepository;

// //     @Autowired 
// //     ReviewCycleRepository reviewCycleRepository;
    
// //     // @Transactional
// //     // @Transactional
// //     // public List<DocumentResponseDto> getDocuments(Long workspaceId) throws ResourceNotFoundException {
    
// //     //     List<Document> documents;
    
// //     //     Workspace workspace = null;
    
// //     //     if (workspaceId != null) {
// //     //         workspace = workspaceRepository.findById(workspaceId)
// //     //                 .orElseThrow(() -> new ResourceNotFoundException("Workspace not found"));
    
// //     //         documents = documentRepository.findByWorkspace(workspace);
// //     //     } else {
// //     //         documents = documentRepository.findAll();
// //     //     }
    
// //     //     List<DocumentResponseDto> documentResponseDtos = new ArrayList<>();
    
// //     //     for (Document document : documents) {
    
// //     //         DocumentResponseDto dto = new DocumentResponseDto();
    
// //     //         dto.setId(document.getId());
// //     //         dto.setTitle(document.getTitle());
// //     //         dto.setCurrentStatus(document.getCurrentStatus());
// //     //         dto.setCreatedAt(document.getCreatedAt());
// //     //         dto.setUpdatedTime(document.getUpdatedAt());
    
// //     //         if (document.getWorkspace() != null) {
// //     //             dto.setWorkspaceName(document.getWorkspace().getName());
// //     //             dto.setWorkspaceId(document.getWorkspace().getId());
// //     //         }
    
// //     //         if (document.getCreatedBy() != null) {
// //     //             dto.setCreatedByUsername(document.getCreatedBy().getUsername());
// //     //         }
    
// //     //         if (document.getLastModifiedBy() != null) {
// //     //             dto.setCreatedByUsername(document.getLastModifiedBy().getUsername());
// //     //         }
    
// //     //         documentResponseDtos.add(dto);
// //     //     }
    
// //     //     return documentResponseDtos;
// //     // }

// //     @Transactional
// // public List<DocumentResponseDto> getDocuments(Long workspaceId, String username)
// //         throws ResourceNotFoundException {

// //     SystemUser currentUser = systemUserRepository.findByUsername(username)
// //             .orElseThrow(() -> new ResourceNotFoundException("User not found"));

// //     List<Document> documents;

// //     // -------- ROLE BASED DOCUMENT ACCESS --------
// //     switch (currentUser.getRole()) {

// //         case PROJECT_DIRECTOR:
// //             documents = (workspaceId != null)
// //                     ? documentRepository.findByWorkspace(
// //                             workspaceRepository.findById(workspaceId)
// //                                     .orElseThrow(() -> new ResourceNotFoundException("Workspace not found")))
// //                     : documentRepository.findAll();
// //             break;

// //         case CONTENT_CREATOR:
// //             documents = documentRepository.findByCreatedBy(currentUser);
// //             break;

// //         case QUALITY_REVIEWER:
// //             documents = documentRepository.findByCurrentStatus(DocumentStatus.IN_REVIEW);
// //             break;

// //         case GUEST_OBSERVER:
// //             documents = documentRepository.findByCurrentStatus(DocumentStatus.APPROVED);
// //             break;

// //         default:
// //             documents = new ArrayList<>();
// //     }

// //     List<DocumentResponseDto> response = new ArrayList<>();

// //     for (Document document : documents) {

// //         DocumentResponseDto dto = new DocumentResponseDto();

// //         dto.setId(document.getId());
// //         dto.setTitle(document.getTitle());
// //         dto.setCurrentStatus(document.getCurrentStatus());

// //         dto.setWorkspaceId(document.getWorkspace().getId());
// //         dto.setWorkspaceName(document.getWorkspace().getName());

// //         dto.setCreatedAt(document.getCreatedAt());
// //         dto.setUpdatedTime(document.getUpdatedAt());

// //         dto.setCreatedByUsername(document.getCreatedBy().getUsername());

// //         if (document.getLastModifiedBy() != null) {
// //             dto.setLastModifiedByUsername(document.getLastModifiedBy().getUsername());
// //         }

// //         response.add(dto);
// //     }

// //     return response;
// // }
    

// // public DocumentResponseDto createDocument(
// //         DocumentRequestDto dto,
// //         String username) throws ResourceNotFoundException {

// //     Workspace workspace = workspaceRepository.findById(dto.getWorkspaceId())
// //             .orElseThrow(() -> new ResourceNotFoundException("Workspace not found"));

// //     SystemUser creator = systemUserRepository.findByUsername(username)
// //             .orElseThrow(() -> new ResourceNotFoundException("User not found"));

// //     Document document = new Document();

// //     document.setTitle(dto.getTitle());
// //     document.setWorkspace(workspace);
// //     document.setCreatedBy(creator);
// //     document.setLastModifiedBy(creator);
// //     document.setCurrentStatus(DocumentStatus.DRAFT);

// //     document = documentRepository.save(document);

// //     DocumentResponseDto response = new DocumentResponseDto();
// //     response.setId(document.getId());
// //     response.setTitle(document.getTitle());
// //     response.setWorkspaceId(workspace.getId());
// //     response.setWorkspaceName(workspace.getName());
// //     response.setCurrentStatus(document.getCurrentStatus());
// //     response.setCreatedAt(document.getCreatedAt());
// //     response.setUpdatedTime(document.getUpdatedAt());
// //     response.setCreatedByUsername(creator.getUsername());
// //     response.setLastModifiedByUsername(creator.getUsername());

// //     return response;
// // }

// //     // public DocumentResponseDto getById(Long docId) throws ResourceNotFoundException
// //     // {
// //     //     Document document=documentRepository.findById(docId).orElseThrow(()-> new ResourceNotFoundException(("Document Not found")));

// //     //     DocumentResponseDto dto=new DocumentResponseDto();

// //     //     dto.setId(document.getId());
// //     //     dto.setWorkspaceName(document.getWorkspace().getName());
// //     //     dto.setWorkspaceId(document.getWorkspace().getId());
// //     //     dto.setTitle(document.getTitle());
// //     //     dto.setCurrentStatus(document.getCurrentStatus());
// //     //     dto.setCreatedAt(document.getCreatedAt());
// //     //     dto.setUpdatedTime(document.getUpdatedAt());
// //     //     dto.setCreatedByUsername(document.getCreatedBy().getUsername());
// //     //     if(document.getLastModifiedBy()!=null)
// //     //     {
// //     //         dto.setLastModifiedByUsername(document.getLastModifiedBy().getUsername());
// //     //     }

// //     //     return dto;
// //     // }

// //     // public DocumentResponseDto createDocument(DocumentRequestDto dto,String username) throws ResourceNotFoundException
// //     // {
// //     //      Workspace workspace=workspaceRepository.findById(dto.getWorkspaceId()).orElseThrow(()-> new ResourceNotFoundException("Workspace not found"));

// //     //      SystemUser systemUser=systemUserRepository.findByUsername(username).orElseThrow(()->new ResourceNotFoundException("User not found"));

// //     //      Document document=new Document();

// //     //      document.setTitle(dto.getTitle());
// //     //      document.setWorkspace(workspace);
// //     //      document.setCreatedBy(systemUser);
// //     //      document.setLastModifiedBy(systemUser);
// //     //      document.setCurrentStatus(DocumentStatus.DRAFT);

// //     //      document=documentRepository.save(document);

// //     //      DocumentResponseDto documentResponseDto=new DocumentResponseDto();

// //     //      documentResponseDto.setId(document.getId());
// //     //      documentResponseDto.setCreatedAt(document.getCreatedAt());
// //     //      documentResponseDto.setCreatedByUsername(systemUser.getUsername());
// //     //      documentResponseDto.setLastModifiedByUsername(systemUser.getUsername());
// //     //      documentResponseDto.setWorkspaceId(workspace.getId());
// //     //      documentResponseDto.setWorkspaceName(workspace.getName());
// //     //      documentResponseDto.setUpdatedTime(document.getUpdatedAt());
// //     //      documentResponseDto.setTitle(document.getTitle());
// //     //      documentResponseDto.setCurrentStatus(document.getCurrentStatus());

// //     //      return documentResponseDto;
// //     // }

// //     public DocumentResponseDto getById(Long docId, String username)
// //         throws ResourceNotFoundException {

// //     Document document = documentRepository.findById(docId)
// //             .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

// //     SystemUser user = systemUserRepository.findByUsername(username)
// //             .orElseThrow(() -> new ResourceNotFoundException("User not found"));

// //     // Guest can only open approved documents.
// //     if (user.getRole() == UserRole.GUEST_OBSERVER &&
// //         document.getCurrentStatus() != DocumentStatus.APPROVED) {

// //         throw new RuntimeException("Guest can only view approved documents.");
// //     }

// //     DocumentResponseDto dto = new DocumentResponseDto();

// //     dto.setId(document.getId());
// //     dto.setTitle(document.getTitle());
// //     dto.setWorkspaceId(document.getWorkspace().getId());
// //     dto.setWorkspaceName(document.getWorkspace().getName());

// //     dto.setCurrentStatus(document.getCurrentStatus());

// //     dto.setCreatedAt(document.getCreatedAt());
// //     dto.setUpdatedTime(document.getUpdatedAt());

// //     dto.setCreatedByUsername(document.getCreatedBy().getUsername());

// //     if (document.getLastModifiedBy() != null) {
// //         dto.setLastModifiedByUsername(document.getLastModifiedBy().getUsername());
// //     }

// //     return dto;
// // }
    
// //     public DocumentResponseDto updateDocument(Long docId,DocumentRequestDto dto,String username) throws ResourceNotFoundException
// //     {
// //         Document document=documentRepository.findById(docId).orElseThrow(()-> new ResourceNotFoundException("Document Not found"));

// //         SystemUser systemUser=systemUserRepository.findByUsername(username).orElseThrow(()->new ResourceNotFoundException("User not found"));

// //         Workspace workspace=workspaceRepository.findById(dto.getWorkspaceId()).orElseThrow(()-> new ResourceNotFoundException("Workspace not found"));
         
// //         document.setTitle(dto.getTitle());
// //         document.setWorkspace(workspace);
// //         document.setLastModifiedBy(systemUser);

// //         document=documentRepository.save(document);

// //         DocumentResponseDto dto2=new DocumentResponseDto();

// //         dto2.setId(document.getId());
// //         dto2.setWorkspaceName(workspace.getName());
// //         dto2.setWorkspaceId(workspace.getId());
// //         dto2.setTitle(document.getTitle());
// //         dto2.setCurrentStatus(document.getCurrentStatus());
// //         dto2.setCreatedAt(document.getCreatedAt());
// //         dto2.setUpdatedTime(document.getUpdatedAt());
// //         dto2.setCreatedByUsername(document.getCreatedBy().getUsername());
// //         if(document.getLastModifiedBy()!=null)
// //         {
// //             dto2.setLastModifiedByUsername(document.getLastModifiedBy().getUsername());
// //         }

// //         return dto2;
// //     }


   
// // //       @Transactional
// // // public DocumentResponseDto submitForReview(Long docId, String username)
// // //         throws ResourceNotFoundException {

// // //     // =========================
// // //     // Find document
// // //     // =========================
// // //     Document document = documentRepository.findById(docId)
// // //             .orElseThrow(() ->
// // //                     new ResourceNotFoundException("Document not found"));

// // //     // =========================
// // //     // Find logged-in creator
// // //     // =========================
// // //     SystemUser creator = systemUserRepository.findByUsername(username)
// // //             .orElseThrow(() ->
// // //                     new ResourceNotFoundException("User not found"));

// // //     // Only owner can submit
// // //     if (!document.getCreatedBy().getId().equals(creator.getId())) {
// // //         throw new RuntimeException("Only the document owner can submit for review.");
// // //     }

// // //     // Already submitted
// // //     if (document.getCurrentStatus() == DocumentStatus.IN_REVIEW) {
// // //         throw new RuntimeException("Document is already under review.");
// // //     }

// // //     // Only draft/rejected documents can be submitted
// // //     if (document.getCurrentStatus() != DocumentStatus.DRAFT &&
// // //         document.getCurrentStatus() != DocumentStatus.REJECTED) {

// // //         throw new RuntimeException("Only Draft or Rejected documents can be submitted.");
// // //     }

// // //     // =========================
// // //     // Get latest version
// // //     // =========================
// // //     DocumentVersion latestVersion = documentVersionRepository
// // //             .findTopByDocumentOrderByVersionNumberDesc(document)
// // //             .orElseThrow(() ->
// // //                     new ResourceNotFoundException("No document version found."));

// // //     // =========================
// // //     // Find reviewer in workspace
// // //     // =========================
// // //     List<WorkspaceMember> reviewers =
// // //             workspaceMemberRepository.findByWorkspaceAndMemberRole(
// // //                     document.getWorkspace(),
// // //                     MemberRole.REVIEWER
// // //             );

// // //     if (reviewers.isEmpty()) {
// // //         throw new ResourceNotFoundException(
// // //                 "No Quality Reviewer assigned to workspace: "
// // //                         + document.getWorkspace().getName());
// // //     }

// // //     SystemUser reviewer = reviewers.get(0).getUser();

// // //     // =========================
// // //     // Prevent duplicate review cycle
// // //     // =========================
// // //     if (reviewCycleRepository.findByVersion(latestVersion).isPresent()) {
// // //         throw new RuntimeException(
// // //                 "A review cycle already exists for this version.");
// // //     }

// // //     // =========================
// // //     // Update document status
// // //     // =========================
// // //     document.setCurrentStatus(DocumentStatus.IN_REVIEW);
// // //     document.setLastModifiedBy(creator);
// // //     documentRepository.save(document);

// // //     // =========================
// // //     // Update version status
// // //     // =========================
// // //     latestVersion.setVersionStatus(com.example.demo.entity.VersionStatus.SUBMITTED);
// // //     documentVersionRepository.save(latestVersion);

// // //     // =========================
// // //     // Create Review Cycle
// // //     // =========================
// // //     ReviewCycle cycle = new ReviewCycle();
// // //     cycle.setVersion(latestVersion);
// // //     cycle.setAssignedReviewer(reviewer);
// // //     cycle.setOpenedAt(java.time.LocalDateTime.now());
// // //     cycle.setDecision(ReviewDecision.PENDING);
// // //     cycle.setFeedbackNotes(null);

// // //     reviewCycleRepository.save(cycle);

// // //     // =========================
// // //     // Response DTO
// // //     // =========================
// // //     DocumentResponseDto dto = new DocumentResponseDto();

// // //     dto.setId(document.getId());
// // //     dto.setTitle(document.getTitle());
// // //     dto.setCurrentStatus(document.getCurrentStatus());
// // //     dto.setWorkspaceId(document.getWorkspace().getId());
// // //     dto.setWorkspaceName(document.getWorkspace().getName());
// // //     dto.setCreatedAt(document.getCreatedAt());
// // //     dto.setUpdatedTime(document.getUpdatedAt());
// // //     dto.setCreatedByUsername(document.getCreatedBy().getUsername());
// // //     dto.setLastModifiedByUsername(creator.getUsername());

// // //     return dto;
// // // }

// // @Transactional
// // public DocumentResponseDto submitForReview(Long docId, String username)
// //         throws ResourceNotFoundException {

// //     Document document = documentRepository.findById(docId)
// //             .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

// //     SystemUser creator = systemUserRepository.findByUsername(username)
// //             .orElseThrow(() -> new ResourceNotFoundException("User not found"));

// //     // Only creator can submit own document.
// //     if (!document.getCreatedBy().getId().equals(creator.getId())) {
// //         throw new RuntimeException("Only creator can submit this document.");
// //     }

// //     if (document.getCurrentStatus() == DocumentStatus.IN_REVIEW) {
// //         throw new RuntimeException("Document already submitted.");
// //     }

// //     DocumentVersion latestVersion = documentVersionRepository
// //             .findTopByDocumentOrderByVersionNumberDesc(document)
// //             .orElseThrow(() -> new ResourceNotFoundException("Create a version before submitting."));

// //     // Reviewer assigned inside workspace
// //     List<WorkspaceMember> reviewers =
// //             workspaceMemberRepository.findByWorkspaceAndMemberRole(
// //                     document.getWorkspace(),
// //                     MemberRole.REVIEWER);

// //     if (reviewers.isEmpty()) {
// //         throw new ResourceNotFoundException("No reviewer assigned in workspace.");
// //     }

// //     SystemUser reviewer = reviewers.get(0).getUser();

// //     // Update document
// //     document.setCurrentStatus(DocumentStatus.IN_REVIEW);
// //     document.setLastModifiedBy(creator);
// //     documentRepository.save(document);

// //     // Update version
// //     latestVersion.setVersionStatus(VersionStatus.SUBMITTED);
// //     documentVersionRepository.save(latestVersion);

// //     // Create review cycle only once
// //     if (reviewCycleRepository.findByVersion(latestVersion).isEmpty()) {

// //         ReviewCycle cycle = new ReviewCycle();

// //         cycle.setVersion(latestVersion);
// //         cycle.setAssignedReviewer(reviewer);
// //         cycle.setOpenedAt(java.time.LocalDateTime.now());
// //         cycle.setDecision(ReviewDecision.PENDING);
// //         cycle.setFeedbackNotes(null);

// //         reviewCycleRepository.save(cycle);
// //     }

// //     // Return updated DTO
// //     DocumentResponseDto dto = new DocumentResponseDto();

// //     dto.setId(document.getId());
// //     dto.setTitle(document.getTitle());
// //     dto.setWorkspaceId(document.getWorkspace().getId());
// //     dto.setWorkspaceName(document.getWorkspace().getName());

// //     dto.setCurrentStatus(DocumentStatus.IN_REVIEW);

// //     dto.setCreatedAt(document.getCreatedAt());
// //     dto.setUpdatedTime(document.getUpdatedAt());

// //     dto.setCreatedByUsername(document.getCreatedBy().getUsername());
// //     dto.setLastModifiedByUsername(creator.getUsername());

// //     return dto;
// // }
    

// //     // public DocumentResponseDto retractSubmission(Long docId,String username) throws ResourceNotFoundException
// //     // {
// //     //     Document document=documentRepository.findById(docId).orElseThrow(()->new ResourceNotFoundException("Document not found"));

// //     //     if(document.getCurrentStatus()!= DocumentStatus.IN_REVIEW)
// //     //     {
// //     //         throw new RuntimeException("Only reviewd document can be retracted");
// //     //     }

// //     //     document.setCurrentStatus(DocumentStatus.DRAFT);

// //     //     document=documentRepository.save(document);

        
// //     //     DocumentResponseDto dto=new DocumentResponseDto();

// //     //     dto.setId(document.getId());
// //     //     dto.setWorkspaceName(document.getWorkspace().getName());
// //     //     dto.setWorkspaceId(document.getWorkspace().getId());
// //     //     dto.setTitle(document.getTitle());
// //     //     dto.setCurrentStatus(document.getCurrentStatus());
// //     //     dto.setCreatedAt(document.getCreatedAt());
// //     //     dto.setUpdatedTime(document.getUpdatedAt());
// //     //     dto.setCreatedByUsername(document.getCreatedBy().getUsername());
// //     //     if(document.getLastModifiedBy()!=null)
// //     //     {
// //     //         dto.setLastModifiedByUsername(document.getLastModifiedBy().getUsername());
// //     //     }

// //     //     return dto;

// //     // }

 
// //     @Transactional
// // public DocumentResponseDto retractSubmission(Long docId, String username)
// //         throws ResourceNotFoundException {

// //     Document document = documentRepository.findById(docId)
// //             .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

// //     SystemUser creator = systemUserRepository.findByUsername(username)
// //             .orElseThrow(() -> new ResourceNotFoundException("User not found"));

// //     if (!document.getCreatedBy().getId().equals(creator.getId())) {
// //         throw new RuntimeException("Only creator can retract submission.");
// //     }

// //     document.setCurrentStatus(DocumentStatus.DRAFT);
// //     document.setLastModifiedBy(creator);

// //     documentRepository.save(document);

// //     DocumentResponseDto dto = new DocumentResponseDto();

// //     dto.setId(document.getId());
// //     dto.setTitle(document.getTitle());

// //     dto.setWorkspaceId(document.getWorkspace().getId());
// //     dto.setWorkspaceName(document.getWorkspace().getName());

// //     dto.setCurrentStatus(DocumentStatus.DRAFT);

// //     dto.setCreatedAt(document.getCreatedAt());
// //     dto.setUpdatedTime(document.getUpdatedAt());

// //     dto.setCreatedByUsername(document.getCreatedBy().getUsername());
// //     dto.setLastModifiedByUsername(creator.getUsername());

// //     return dto;
// // }

// //     // public void archiveDocument(Long docId,String username) throws ResourceNotFoundException
// //     // {
// //     //     Document document=documentRepository.findById(docId).orElseThrow(()->new ResourceNotFoundException("Document not found"));

// //     //     if(document.getCurrentStatus()== DocumentStatus.ARCHIVED)
// //     //     {
// //     //         throw new RuntimeException("Document is archived already");
// //     //     }

// //     //     document.setCurrentStatus(DocumentStatus.ARCHIVED);

// //     //     document=documentRepository.save(document);

        
// //     //     DocumentResponseDto dto=new DocumentResponseDto();

// //     //     dto.setId(document.getId());
// //     //     dto.setWorkspaceName(document.getWorkspace().getName());
// //     //     dto.setWorkspaceId(document.getWorkspace().getId());
// //     //     dto.setTitle(document.getTitle());
// //     //     dto.setCurrentStatus(document.getCurrentStatus());
// //     //     dto.setCreatedAt(document.getCreatedAt());
// //     //     dto.setUpdatedTime(document.getUpdatedAt());
// //     //     dto.setCreatedByUsername(document.getCreatedBy().getUsername());
// //     //     if(document.getLastModifiedBy()!=null)
// //     //     {
// //     //         dto.setLastModifiedByUsername(document.getLastModifiedBy().getUsername());
// //     //     }

// //     // }

// // //     @Transactional
// // // public DocumentResponseDto archiveDocument(Long docId, String username)
// // //         throws ResourceNotFoundException {

// // //     Document document = documentRepository.findById(docId)
// // //             .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

// // //     SystemUser director = systemUserRepository.findByUsername(username)
// // //             .orElseThrow(() -> new ResourceNotFoundException("User not found"));

// // //     document.setCurrentStatus(DocumentStatus.ARCHIVED);
// // //     document.setLastModifiedBy(director);

// // //     documentRepository.save(document);

// // //     DocumentResponseDto dto = new DocumentResponseDto();

// // //     dto.setId(document.getId());
// // //     dto.setTitle(document.getTitle());

// // //     dto.setWorkspaceId(document.getWorkspace().getId());
// // //     dto.setWorkspaceName(document.getWorkspace().getName());

// // //     dto.setCurrentStatus(DocumentStatus.ARCHIVED);

// // //     dto.setCreatedAt(document.getCreatedAt());
// // //     dto.setUpdatedTime(document.getUpdatedAt());

// // //     dto.setCreatedByUsername(document.getCreatedBy().getUsername());
// // //     dto.setLastModifiedByUsername(director.getUsername());

// // //     return dto;
// // // }

// // public DocumentResponseDto archiveDocument(Long docId, String username)
// //         throws ResourceNotFoundException {

// //     Document document = documentRepository.findById(docId)
// //             .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

// //     SystemUser director = systemUserRepository.findByUsername(username)
// //             .orElseThrow(() -> new ResourceNotFoundException("User not found"));

// //     document.setCurrentStatus(DocumentStatus.ARCHIVED);
// //     document.setLastModifiedBy(director);

// //     documentRepository.save(document);

// //     DocumentResponseDto dto = new DocumentResponseDto();
// //     dto.setId(document.getId());
// //     dto.setTitle(document.getTitle());
// //     dto.setWorkspaceId(document.getWorkspace().getId());
// //     dto.setWorkspaceName(document.getWorkspace().getName());
// //     dto.setCurrentStatus(document.getCurrentStatus());
// //     dto.setCreatedAt(document.getCreatedAt());
// //     dto.setUpdatedTime(document.getUpdatedAt());
// //     dto.setCreatedByUsername(document.getCreatedBy().getUsername());
// //     dto.setLastModifiedByUsername(director.getUsername());

// //     return dto;
// // }

// //     public void deleteDocument(Long id,String username) throws ResourceNotFoundException
// //     {
// //         Document document=documentRepository.findById(id).orElseThrow(()-> new ResourceNotFoundException("Document not found"));

// //         documentRepository.delete(document);
// //     }

// //     public Object retractReview(Long id, String username) {
// //         // TODO Auto-generated method stub
// //         throw new UnsupportedOperationException("Unimplemented method 'retractReview'");
// //     }


// // }

// package com.example.demo.service;

// import java.util.ArrayList;
// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;
// import org.springframework.transaction.annotation.Transactional;

// import com.example.demo.dto.DocumentRequestDto;
// import com.example.demo.dto.DocumentResponseDto;
// import com.example.demo.entity.Document;
// import com.example.demo.entity.DocumentStatus;
// import com.example.demo.entity.DocumentVersion;
// import com.example.demo.entity.MemberRole;
// import com.example.demo.entity.ReviewCycle;
// import com.example.demo.entity.ReviewDecision;
// import com.example.demo.entity.SystemUser;
// import com.example.demo.entity.UserRole;
// import com.example.demo.entity.VersionStatus;
// import com.example.demo.entity.Workspace;
// import com.example.demo.entity.WorkspaceMember;
// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.repository.DocumentRepository;
// import com.example.demo.repository.DocumentVersionRepository;
// import com.example.demo.repository.ReviewCycleRepository;
// import com.example.demo.repository.SystemUserRepository;
// import com.example.demo.repository.WorkspaceMemberRepository;
// import com.example.demo.repository.WorkspaceRepository;

// @Service
// public class DocumentService {

//     @Autowired
//     private DocumentRepository documentRepository;

//     @Autowired
//     private DocumentVersionRepository documentVersionRepository;

//     @Autowired
//     private SystemUserRepository systemUserRepository;

//     @Autowired
//     private WorkspaceRepository workspaceRepository;

//     @Autowired
//     private WorkspaceMemberRepository workspaceMemberRepository;

//     @Autowired
//     private ReviewCycleRepository reviewCycleRepository;

//     // =========================================================
//     // GET DOCUMENTS (Role Based Access)
//     // =========================================================
//     @Transactional(readOnly = true)
//     public List<DocumentResponseDto> getDocuments(Long workspaceId, String username)
//             throws ResourceNotFoundException {

//         SystemUser currentUser = systemUserRepository.findByUsername(username)
//                 .orElseThrow(() -> new ResourceNotFoundException("User not found"));

//         List<Document> documents = new ArrayList<>();

//         switch (currentUser.getRole()) {

//             case PROJECT_DIRECTOR:
//                 if (workspaceId != null) {
//                     Workspace workspace = workspaceRepository.findById(workspaceId)
//                             .orElseThrow(() -> new ResourceNotFoundException("Workspace not found"));

//                     documents = documentRepository.findByWorkspace(workspace);
//                 } else {
//                     documents = documentRepository.findAll();
//                 }
//                 break;

//             case CONTENT_CREATOR:
//                 documents = documentRepository.findByCreatedBy(currentUser);
//                 break;

//             case QUALITY_REVIEWER:
//                 documents = documentRepository.findByCurrentStatus(DocumentStatus.IN_REVIEW);
//                 break;

//             case GUEST_OBSERVER:
//                 documents = documentRepository.findByCurrentStatus(DocumentStatus.APPROVED);
//                 break;
//         }

//         List<DocumentResponseDto> response = new ArrayList<>();

//         for (Document document : documents) {

//             DocumentResponseDto dto = new DocumentResponseDto();

//             dto.setId(document.getId());
//             dto.setTitle(document.getTitle());

//             dto.setWorkspaceId(document.getWorkspace().getId());
//             dto.setWorkspaceName(document.getWorkspace().getName());

//             dto.setCurrentStatus(document.getCurrentStatus());

//             dto.setCreatedAt(document.getCreatedAt());
//             dto.setUpdatedTime(document.getUpdatedAt());

//             dto.setCreatedByUsername(document.getCreatedBy().getUsername());

//             if (document.getLastModifiedBy() != null) {
//                 dto.setLastModifiedByUsername(
//                         document.getLastModifiedBy().getUsername());
//             }

//             response.add(dto);
//         }

//         return response;
//     }

//     // =========================================================
//     // GET DOCUMENT BY ID (Role Based Access)
//     // =========================================================
//     @Transactional(readOnly = true)
//     public DocumentResponseDto getById(Long docId, String username)
//             throws ResourceNotFoundException {

//         Document document = documentRepository.findById(docId)
//                 .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

//         SystemUser currentUser = systemUserRepository.findByUsername(username)
//                 .orElseThrow(() -> new ResourceNotFoundException("User not found"));

//         // ---------------- RBAC ----------------

//         if (currentUser.getRole() == UserRole.CONTENT_CREATOR &&
//                 !document.getCreatedBy().getId().equals(currentUser.getId())) {

//             throw new RuntimeException("You can only view your own documents.");
//         }

//         if (currentUser.getRole() == UserRole.QUALITY_REVIEWER &&
//                 document.getCurrentStatus() != DocumentStatus.IN_REVIEW) {

//             throw new RuntimeException("Reviewer can only view documents under review.");
//         }

//         if (currentUser.getRole() == UserRole.GUEST_OBSERVER &&
//                 document.getCurrentStatus() != DocumentStatus.APPROVED) {

//             throw new RuntimeException("Guest can only view approved documents.");
//         }

//         DocumentResponseDto dto = new DocumentResponseDto();

//         dto.setId(document.getId());
//         dto.setTitle(document.getTitle());

//         dto.setWorkspaceId(document.getWorkspace().getId());
//         dto.setWorkspaceName(document.getWorkspace().getName());

//         dto.setCurrentStatus(document.getCurrentStatus());

//         dto.setCreatedAt(document.getCreatedAt());
//         dto.setUpdatedTime(document.getUpdatedAt());

//         dto.setCreatedByUsername(document.getCreatedBy().getUsername());

//         if (document.getLastModifiedBy() != null) {
//             dto.setLastModifiedByUsername(
//                     document.getLastModifiedBy().getUsername());
//         }

//         return dto;
//     }

//     // =========================================================
// // CREATE DOCUMENT
// // CONTENT CREATOR ONLY
// // =========================================================
// // @Transactional
// // public DocumentResponseDto createDocument(
// //         DocumentRequestDto dto,
// //         String username)
// //         throws ResourceNotFoundException {

// //     Workspace workspace = workspaceRepository.findById(dto.getWorkspaceId())
// //             .orElseThrow(() ->
// //                     new ResourceNotFoundException("Workspace not found"));

// //     SystemUser creator = systemUserRepository.findByUsername(username)
// //             .orElseThrow(() ->
// //                     new ResourceNotFoundException("User not found"));

// //     // RBAC: Only Content Creator can create documents
// //     if (creator.getRole() != UserRole.CONTENT_CREATOR) {
// //         throw new RuntimeException("Only Content Creator can create documents.");
// //     }

// //     // Workspace must be ACTIVE
// //     if (workspace.getStatus() != com.example.demo.entity.WorkspaceStatus.ACTIVE) {
// //         throw new RuntimeException("Cannot create document in an archived workspace.");
// //     }

// //     // Creator must belong to workspace
// //     if (!workspaceMemberRepository.existsByWorkspaceAndUser(workspace, creator)) {
// //         throw new RuntimeException("You are not a member of this workspace.");
// //     }

// //     Document document = new Document();

// //     document.setTitle(dto.getTitle());
// //     document.setWorkspace(workspace);
// //     document.setCreatedBy(creator);
// //     document.setLastModifiedBy(creator);
// //     document.setCurrentStatus(DocumentStatus.DRAFT);

// //     document = documentRepository.save(document);

// //     // -------- Create Version 1 automatically --------
// //     DocumentVersion version = new DocumentVersion();

// //     version.setDocument(document);
// //     version.setVersionNumber(1);
// //     version.setCommitMessage("Initial Draft");
// //     version.setContentDelta(dto.getDescription());
// //     version.setAuthor(creator);
// //     version.setVersionStatus(VersionStatus.DRAFT);

// //     documentVersionRepository.save(version);

// //     DocumentResponseDto response = new DocumentResponseDto();

// //     response.setId(document.getId());
// //     response.setTitle(document.getTitle());

// //     response.setWorkspaceId(workspace.getId());
// //     response.setWorkspaceName(workspace.getName());

// //     response.setCurrentStatus(document.getCurrentStatus());

// //     response.setCreatedAt(document.getCreatedAt());
// //     response.setUpdatedTime(document.getUpdatedAt());

// //     response.setCreatedByUsername(creator.getUsername());
// //     response.setLastModifiedByUsername(creator.getUsername());

// //     return response;
// // }


// // // =========================================================
// // // UPDATE DOCUMENT
// // // CONTENT CREATOR (OWNER) ONLY
// // // =========================================================
// // @Transactional
// // public DocumentResponseDto updateDocument(
// //         Long docId,
// //         DocumentRequestDto dto,
// //         String username)
// //         throws ResourceNotFoundException {

// //     Document document = documentRepository.findById(docId)
// //             .orElseThrow(() ->
// //                     new ResourceNotFoundException("Document not found"));

// //     SystemUser creator = systemUserRepository.findByUsername(username)
// //             .orElseThrow(() ->
// //                     new ResourceNotFoundException("User not found"));

// //     // RBAC: Only owner can update
// //     if (!document.getCreatedBy().getId().equals(creator.getId())) {
// //         throw new RuntimeException("Only the document owner can update this document.");
// //     }

// //     // Cannot edit while under review or approved
// //     if (document.getCurrentStatus() == DocumentStatus.IN_REVIEW ||
// //         document.getCurrentStatus() == DocumentStatus.APPROVED ||
// //         document.getCurrentStatus() == DocumentStatus.ARCHIVED) {

// //         throw new RuntimeException(
// //                 "Cannot edit a document that is under review, approved or archived.");
// //     }

// //     Workspace workspace = workspaceRepository.findById(dto.getWorkspaceId())
// //             .orElseThrow(() ->
// //                     new ResourceNotFoundException("Workspace not found"));

// //     document.setTitle(dto.getTitle());
// //     document.setWorkspace(workspace);
// //     document.setLastModifiedBy(creator);

// //     document = documentRepository.save(document);

// //     // -------- Create New Draft Version --------
// //     int nextVersion =
// //             documentVersionRepository.countByDocument(document) + 1;

// //     DocumentVersion version = new DocumentVersion();

// //     version.setDocument(document);
// //     version.setVersionNumber(nextVersion);
// //     version.setCommitMessage("Document updated");
// //     version.setContentDelta(dto.getDescription());
// //     version.setAuthor(creator);
// //     version.setVersionStatus(VersionStatus.DRAFT);

// //     documentVersionRepository.save(version);

// //     DocumentResponseDto response = new DocumentResponseDto();

// //     response.setId(document.getId());
// //     response.setTitle(document.getTitle());

// //     response.setWorkspaceId(workspace.getId());
// //     response.setWorkspaceName(workspace.getName());

// //     response.setCurrentStatus(document.getCurrentStatus());

// //     response.setCreatedAt(document.getCreatedAt());
// //     response.setUpdatedTime(document.getUpdatedAt());

// //     response.setCreatedByUsername(document.getCreatedBy().getUsername());
// //     response.setLastModifiedByUsername(creator.getUsername());

// //     return response;
// // }

// public DocumentResponseDto updateDocument(Long documentId,
//                                           DocumentRequestDto dto,
//                                           String username)
//         throws ResourceNotFoundException {

//     Document document = documentRepository.findById(documentId)
//             .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

//     SystemUser creator = systemUserRepository.findByUsername(username)
//             .orElseThrow(() -> new ResourceNotFoundException("User not found"));

//     if (!document.getCreatedBy().getId().equals(creator.getId())) {
//         throw new RuntimeException("Only the creator can edit this document.");
//     }

//     if (document.getCurrentStatus() == DocumentStatus.IN_REVIEW) {
//         throw new RuntimeException("Cannot edit a document under review.");
//     }

//     document.setTitle(dto.getTitle());
//     document.setLastModifiedBy(creator);

//     documentRepository.save(document);

//     int nextVersion =
//             documentVersionRepository.countByDocument(document) + 1;

//     DocumentVersion version = new DocumentVersion();
//     version.setDocument(document);
//     version.setVersionNumber(nextVersion);
//     version.setContentDelta(dto.getDescription());
//     version.setCommitMessage("Document updated");
//     version.setAuthor(creator);
//     version.setVersionStatus(VersionStatus.DRAFT);

//     documentVersionRepository.save(version);

//     DocumentResponseDto response = new DocumentResponseDto();
//     response.setId(document.getId());
//     response.setTitle(document.getTitle());
//     response.setWorkspaceId(document.getWorkspace().getId());
//     response.setWorkspaceName(document.getWorkspace().getName());
//     response.setCurrentStatus(document.getCurrentStatus());
//     response.setCreatedByUsername(document.getCreatedBy().getUsername());
//     response.setLastModifiedByUsername(creator.getUsername());
//     response.setCreatedAt(document.getCreatedAt());
//     response.setUpdatedTime(document.getUpdatedAt());

//     return response;
// }

// @Transactional
// public DocumentResponseDto createDocument(DocumentRequestDto dto, String username)
//         throws ResourceNotFoundException {

//     SystemUser creator = systemUserRepository.findByUsername(username)
//             .orElseThrow(() -> new ResourceNotFoundException("User not found"));

//     Workspace workspace = workspaceRepository.findById(dto.getWorkspaceId())
//             .orElseThrow(() -> new ResourceNotFoundException("Workspace not found"));

//     Document document = new Document();
//     document.setTitle(dto.getTitle());
//     document.setWorkspace(workspace);
//     document.setCreatedBy(creator);
//     document.setLastModifiedBy(creator);
//     document.setCurrentStatus(DocumentStatus.DRAFT);

//     document = documentRepository.save(document);

//     DocumentVersion version = new DocumentVersion();
//     version.setDocument(document);
//     version.setVersionNumber(1);
//     version.setContentDelta(dto.getDescription());
//     version.setCommitMessage("Initial Draft");
//     version.setAuthor(creator);
//     version.setVersionStatus(VersionStatus.DRAFT);

//     documentVersionRepository.save(version);

//     DocumentResponseDto response = new DocumentResponseDto();
//     response.setId(document.getId());
//     response.setTitle(document.getTitle());
//     response.setWorkspaceId(workspace.getId());
//     response.setWorkspaceName(workspace.getName());
//     response.setCurrentStatus(document.getCurrentStatus());
//     response.setCreatedAt(document.getCreatedAt());
//     response.setUpdatedTime(document.getUpdatedAt());
//     response.setCreatedByUsername(creator.getUsername());
//     response.setLastModifiedByUsername(creator.getUsername());

//     return response;
// }
// // =========================================================
// // SUBMIT DOCUMENT FOR REVIEW
// // CONTENT CREATOR ONLY
// // =========================================================
// @Transactional
// public DocumentResponseDto submitForReview(Long docId, String username)
//         throws ResourceNotFoundException {

//     // -------------------------------
//     // Fetch document
//     // -------------------------------
//     Document document = documentRepository.findById(docId)
//             .orElseThrow(() ->
//                     new ResourceNotFoundException("Document not found"));

//     // Logged in user
//     SystemUser creator = systemUserRepository.findByUsername(username)
//             .orElseThrow(() ->
//                     new ResourceNotFoundException("User not found"));

//     // -------------------------------
//     // RBAC Validation
//     // -------------------------------
//     if (creator.getRole() != UserRole.CONTENT_CREATOR) {
//         throw new RuntimeException("Only Content Creator can submit documents.");
//     }

//     // Only owner can submit
//     if (!document.getCreatedBy().getId().equals(creator.getId())) {
//         throw new RuntimeException("You can submit only your own documents.");
//     }

//     // Workspace should be active
//     if (document.getWorkspace().getStatus() != com.example.demo.entity.WorkspaceStatus.ACTIVE) {
//         throw new RuntimeException("Workspace is archived.");
//     }

//     // Valid document states
//     if (document.getCurrentStatus() == DocumentStatus.IN_REVIEW) {
//         throw new RuntimeException("Document is already under review.");
//     }

//     if (document.getCurrentStatus() == DocumentStatus.APPROVED) {
//         throw new RuntimeException("Approved document cannot be submitted again.");
//     }

//     if (document.getCurrentStatus() == DocumentStatus.ARCHIVED) {
//         throw new RuntimeException("Archived document cannot be submitted.");
//     }

//     // -------------------------------
//     // Latest Version
//     // -------------------------------
//     DocumentVersion latestVersion = documentVersionRepository
//             .findTopByDocumentOrderByVersionNumberDesc(document)
//             .orElseThrow(() ->
//                     new ResourceNotFoundException(
//                             "Create a version before submitting the document."));

//     // Already submitted version
//     if (latestVersion.getVersionStatus() == VersionStatus.SUBMITTED) {
//         throw new RuntimeException("Latest version is already submitted.");
//     }

//     // -------------------------------
//     // Find Quality Reviewer
//     // -------------------------------
//     List<WorkspaceMember> reviewers =
//             workspaceMemberRepository.findByWorkspaceAndMemberRole(
//                     document.getWorkspace(),
//                     MemberRole.REVIEWER);

//     if (reviewers.isEmpty()) {
//         throw new RuntimeException(
//                 "No Quality Reviewer assigned to this workspace.");
//     }

//     SystemUser reviewer = reviewers.get(0).getUser();

//     // -------------------------------
//     // Update Document
//     // -------------------------------
//     document.setCurrentStatus(DocumentStatus.IN_REVIEW);
//     document.setLastModifiedBy(creator);

//     documentRepository.save(document);

//     // -------------------------------
//     // Update Version
//     // -------------------------------
//     latestVersion.setVersionStatus(VersionStatus.SUBMITTED);

//     documentVersionRepository.save(latestVersion);

//     // -------------------------------
//     // Create Review Cycle
//     // -------------------------------
//     if (reviewCycleRepository.findByVersion(latestVersion).isEmpty()) {

//         ReviewCycle reviewCycle = new ReviewCycle();

//         reviewCycle.setVersion(latestVersion);
//         reviewCycle.setAssignedReviewer(reviewer);
//         reviewCycle.setOpenedAt(java.time.LocalDateTime.now());
//         reviewCycle.setDecision(ReviewDecision.PENDING);
//         reviewCycle.setFeedbackNotes("");

//         reviewCycleRepository.save(reviewCycle);
//     }

//     // -------------------------------
//     // Response DTO
//     // -------------------------------
//     DocumentResponseDto response = new DocumentResponseDto();

//     response.setId(document.getId());
//     response.setTitle(document.getTitle());

//     response.setWorkspaceId(document.getWorkspace().getId());
//     response.setWorkspaceName(document.getWorkspace().getName());

//     response.setCurrentStatus(document.getCurrentStatus());

//     response.setCreatedAt(document.getCreatedAt());
//     response.setUpdatedTime(document.getUpdatedAt());

//     response.setCreatedByUsername(document.getCreatedBy().getUsername());
//     response.setLastModifiedByUsername(creator.getUsername());

//     return response;
// }

// // =========================================================
// // RETRACT DOCUMENT SUBMISSION
// // CONTENT CREATOR ONLY
// // =========================================================
// @Transactional
// public DocumentResponseDto retractSubmission(Long docId, String username)
//         throws ResourceNotFoundException {

//     Document document = documentRepository.findById(docId)
//             .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

//     SystemUser creator = systemUserRepository.findByUsername(username)
//             .orElseThrow(() -> new ResourceNotFoundException("User not found"));

//     // RBAC
//     if (creator.getRole() != UserRole.CONTENT_CREATOR) {
//         throw new RuntimeException("Only Content Creator can retract a submission.");
//     }

//     if (!document.getCreatedBy().getId().equals(creator.getId())) {
//         throw new RuntimeException("You can retract only your own document.");
//     }

//     if (document.getCurrentStatus() != DocumentStatus.IN_REVIEW) {
//         throw new RuntimeException("Only documents under review can be retracted.");
//     }

//     // Change document back to Draft
//     document.setCurrentStatus(DocumentStatus.DRAFT);
//     document.setLastModifiedBy(creator);
//     documentRepository.save(document);

//     // Change latest version back to Draft
//     DocumentVersion latestVersion = documentVersionRepository
//             .findTopByDocumentOrderByVersionNumberDesc(document)
//             .orElseThrow(() -> new ResourceNotFoundException("Version not found"));

//     latestVersion.setVersionStatus(VersionStatus.DRAFT);
//     documentVersionRepository.save(latestVersion);

//     // Remove pending review cycle
//     reviewCycleRepository.findByVersion(latestVersion).ifPresent(review -> {
//         if (review.getDecision() == ReviewDecision.PENDING) {
//             reviewCycleRepository.delete(review);
//         }
//     });

//     DocumentResponseDto dto = new DocumentResponseDto();

//     dto.setId(document.getId());
//     dto.setTitle(document.getTitle());
//     dto.setWorkspaceId(document.getWorkspace().getId());
//     dto.setWorkspaceName(document.getWorkspace().getName());
//     dto.setCurrentStatus(document.getCurrentStatus());
//     dto.setCreatedAt(document.getCreatedAt());
//     dto.setUpdatedTime(document.getUpdatedAt());
//     dto.setCreatedByUsername(document.getCreatedBy().getUsername());
//     dto.setLastModifiedByUsername(creator.getUsername());

//     return dto;
// }

// // =========================================================
// // ARCHIVE DOCUMENT
// // PROJECT DIRECTOR ONLY
// // =========================================================
// @Transactional
// public DocumentResponseDto archiveDocument(Long docId, String username)
//         throws ResourceNotFoundException {

//     Document document = documentRepository.findById(docId)
//             .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

//     SystemUser director = systemUserRepository.findByUsername(username)
//             .orElseThrow(() -> new ResourceNotFoundException("User not found"));

//     if (director.getRole() != UserRole.PROJECT_DIRECTOR) {
//         throw new RuntimeException("Only Project Director can archive documents.");
//     }

//     if (document.getCurrentStatus() == DocumentStatus.ARCHIVED) {
//         throw new RuntimeException("Document is already archived.");
//     }

//     document.setCurrentStatus(DocumentStatus.ARCHIVED);
//     document.setLastModifiedBy(director);

//     documentRepository.save(document);

//     DocumentResponseDto dto = new DocumentResponseDto();

//     dto.setId(document.getId());
//     dto.setTitle(document.getTitle());
//     dto.setWorkspaceId(document.getWorkspace().getId());
//     dto.setWorkspaceName(document.getWorkspace().getName());
//     dto.setCurrentStatus(document.getCurrentStatus());
//     dto.setCreatedAt(document.getCreatedAt());
//     dto.setUpdatedTime(document.getUpdatedAt());
//     dto.setCreatedByUsername(document.getCreatedBy().getUsername());
//     dto.setLastModifiedByUsername(director.getUsername());

//     return dto;
// }

// // =========================================================
// // DELETE DOCUMENT
// // CONTENT CREATOR (OWNER) OR PROJECT DIRECTOR
// // =========================================================
// @Transactional
// public void deleteDocument(Long docId, String username)
//         throws ResourceNotFoundException {

//     Document document = documentRepository.findById(docId)
//             .orElseThrow(() -> new ResourceNotFoundException("Document not found"));

//     SystemUser user = systemUserRepository.findByUsername(username)
//             .orElseThrow(() -> new ResourceNotFoundException("User not found"));

//     boolean isDirector = user.getRole() == UserRole.PROJECT_DIRECTOR;
//     boolean isOwner = document.getCreatedBy().getId().equals(user.getId());

//     if (!isDirector && !isOwner) {
//         throw new RuntimeException(
//                 "Only the document owner or Project Director can delete this document.");
//     }

//     // Delete review cycle first
//     DocumentVersion latestVersion = documentVersionRepository
//             .findTopByDocumentOrderByVersionNumberDesc(document)
//             .orElse(null);

//     if (latestVersion != null) {
//         reviewCycleRepository.findByVersion(latestVersion)
//                 .ifPresent(reviewCycleRepository::delete);
//     }

//     // Delete versions
//     List<DocumentVersion> versions =
//             documentVersionRepository.findByDocumentOrderByVersionNumberDesc(document);

//     documentVersionRepository.deleteAll(versions);

//     // Delete document
//     documentRepository.delete(document);
// }

// // =========================================================
// // RETRACT REVIEW
// // (Creator retracts pending review back to Draft)
// // =========================================================
// @Transactional
// public DocumentResponseDto retractReview(Long docId, String username)
//         throws ResourceNotFoundException {

//     Document document = documentRepository.findById(docId)
//             .orElseThrow(() ->
//                     new ResourceNotFoundException("Document not found"));

//     SystemUser creator = systemUserRepository.findByUsername(username)
//             .orElseThrow(() ->
//                     new ResourceNotFoundException("User not found"));

//     if (creator.getRole() != UserRole.CONTENT_CREATOR) {
//         throw new RuntimeException("Only Content Creator can retract review.");
//     }

//     if (!document.getCreatedBy().getId().equals(creator.getId())) {
//         throw new RuntimeException("You can retract only your own document.");
//     }

//     if (document.getCurrentStatus() != DocumentStatus.IN_REVIEW) {
//         throw new RuntimeException("Document is not under review.");
//     }

//     // Update document status
//     document.setCurrentStatus(DocumentStatus.DRAFT);
//     document.setLastModifiedBy(creator);

//     documentRepository.save(document);

//     // Update latest version
//     DocumentVersion latestVersion = documentVersionRepository
//             .findTopByDocumentOrderByVersionNumberDesc(document)
//             .orElseThrow(() ->
//                     new ResourceNotFoundException("Version not found"));

//     latestVersion.setVersionStatus(VersionStatus.DRAFT);
//     documentVersionRepository.save(latestVersion);

//     // Delete pending review cycle
//     reviewCycleRepository.findByVersion(latestVersion)
//             .ifPresent(review -> {
//                 if (review.getDecision() == ReviewDecision.PENDING) {
//                     reviewCycleRepository.delete(review);
//                 }
//             });

//     return convertToDto(document);
// }

// // =========================================================
// // COMMON DTO CONVERTER
// // =========================================================
// private DocumentResponseDto convertToDto(Document document) {

//     DocumentResponseDto dto = new DocumentResponseDto();

//     dto.setId(document.getId());
//     dto.setTitle(document.getTitle());

//     if (document.getWorkspace() != null) {
//         dto.setWorkspaceId(document.getWorkspace().getId());
//         dto.setWorkspaceName(document.getWorkspace().getName());
//     }

//     dto.setCurrentStatus(document.getCurrentStatus());

//     dto.setCreatedAt(document.getCreatedAt());
//     dto.setUpdatedTime(document.getUpdatedAt());

//     if (document.getCreatedBy() != null) {
//         dto.setCreatedByUsername(document.getCreatedBy().getUsername());
//     }

//     if (document.getLastModifiedBy() != null) {
//         dto.setLastModifiedByUsername(
//                 document.getLastModifiedBy().getUsername());
//     }

//     return dto;
// }

// }

package com.example.demo.service;

import com.example.demo.dto.DocumentRequestDto;
import com.example.demo.dto.DocumentResponseDto;
import com.example.demo.entity.*;
import com.example.demo.exception.BadRequestException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.exception.UnauthorizedException;
import com.example.demo.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class DocumentService {

    private final DocumentRepository documentRepository;
    private final WorkspaceRepository workspaceRepository;
    private final DocumentVersionRepository versionRepository;
    private final ReviewCycleRepository reviewCycleRepository;
    private final WorkspaceMemberRepository workspaceMemberRepository;
    private final SystemUserRepository userRepository;
    private final AuditService auditService;

    public DocumentService(DocumentRepository documentRepository,
                           WorkspaceRepository workspaceRepository,
                           DocumentVersionRepository versionRepository,
                           ReviewCycleRepository reviewCycleRepository,
                           WorkspaceMemberRepository workspaceMemberRepository,
                           SystemUserRepository userRepository,
                           AuditService auditService) {
        this.documentRepository = documentRepository;
        this.workspaceRepository = workspaceRepository;
        this.versionRepository = versionRepository;
        this.reviewCycleRepository = reviewCycleRepository;
        this.workspaceMemberRepository = workspaceMemberRepository;
        this.userRepository = userRepository;
        this.auditService = auditService;
    }

    @Transactional
    public DocumentResponseDto createDocument(DocumentRequestDto dto, String authorUsername) {
        Workspace ws = workspaceRepository.findById(dto.getWorkspaceId())
                .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with id: " + dto.getWorkspaceId()));

        SystemUser author = userRepository.findByUsername(authorUsername).orElse(null);
        if (author == null) {
            author = userRepository.findAll().stream().findFirst().orElse(null);
        }

        Document doc = Document.builder()
                .title(dto.getTitle())
                .description(dto.getDescription())
                .workspace(ws)
                .createdBy(author)
                .lastModifiedBy(author)
                .authorUsername(author != null ? author.getUsername() : (authorUsername != null ? authorUsername : "creator"))
                .currentStatus(DocumentStatus.DRAFT)
                .build();

        doc = documentRepository.save(doc);

        // Auto-create Version 1
        DocumentVersion v1 = DocumentVersion.builder()
                .document(doc)
                .versionNumber(1)
                .contentDelta(dto.getDescription() != null && !dto.getDescription().isBlank() ? dto.getDescription() : "Initial draft content.")
                .commitMessage("Initial document creation")
                .author(author)
                .authorUsername(doc.getAuthorUsername())
                .status("DRAFT")
                .build();
        versionRepository.save(v1);

        auditService.log(authorUsername, "DOCUMENT_CREATED", "Document", doc.getId(),
                "Created document: " + doc.getTitle() + " in workspace: " + ws.getName());

        return mapToDto(doc);
    }

    @Transactional(readOnly = true)
    public List<DocumentResponseDto> getAllDocuments(Long workspaceId) {
        if (workspaceId != null) {
            return documentRepository.findByWorkspaceId(workspaceId)
                    .stream().map(this::mapToDto).collect(Collectors.toList());
        }
        return documentRepository.findAll()
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public DocumentResponseDto getDocumentById(Long id) {
        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));
        return mapToDto(doc);
    }

    @Transactional
    public DocumentResponseDto updateDocument(Long id, DocumentRequestDto dto, String username) {
        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));

        if (username != null && doc.getAuthorUsername() != null && !doc.getAuthorUsername().equalsIgnoreCase(username)) {
            throw new UnauthorizedException("You can only edit your own documents");
        }

        doc.setTitle(dto.getTitle());
        if (dto.getDescription() != null) doc.setDescription(dto.getDescription());
        if (dto.getWorkspaceId() != null && !dto.getWorkspaceId().equals(doc.getWorkspace().getId())) {
            Workspace ws = workspaceRepository.findById(dto.getWorkspaceId())
                    .orElseThrow(() -> new ResourceNotFoundException("Workspace not found with id: " + dto.getWorkspaceId()));
            doc.setWorkspace(ws);
        }

        doc = documentRepository.save(doc);

        auditService.log(username, "DOCUMENT_UPDATED", "Document", doc.getId(),
                "Updated document metadata: " + doc.getTitle());

        return mapToDto(doc);
    }

    @Transactional
    public void deleteDocument(Long id, String username) {
        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));

        boolean isDirector = false;
        if (username != null) {
            SystemUser user = userRepository.findByUsername(username).orElse(null);
            if (user != null && user.getRole() == UserRole.PROJECT_DIRECTOR) {
                isDirector = true;
            }
        }

        if (!isDirector) {
            if (doc.getAuthorUsername() != null && !doc.getAuthorUsername().equalsIgnoreCase(username)) {
                throw new UnauthorizedException("You can only delete your own documents");
            }
            if (doc.getCurrentStatus() != DocumentStatus.DRAFT) {
                throw new BadRequestException("Only draft documents can be deleted by creators");
            }
        }

        documentRepository.delete(doc);

        auditService.log(username, "DOCUMENT_DELETED", "Document", id,
                "Deleted document: " + doc.getTitle());
    }

    @Transactional
    public DocumentResponseDto submitForReview(Long id, String username) {
        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));

        SystemUser caller = userRepository.findByUsername(username).orElse(null);
        boolean isDirector = caller != null && caller.getRole() == UserRole.PROJECT_DIRECTOR;
        if (username != null && doc.getAuthorUsername() != null && !doc.getAuthorUsername().equalsIgnoreCase(username) && !isDirector) {
            throw new UnauthorizedException("You can only submit your own documents for review");
        }

        if (doc.getCurrentStatus() != DocumentStatus.DRAFT && doc.getCurrentStatus() != DocumentStatus.REJECTED) {
            throw new BadRequestException("Document can only be submitted for review from DRAFT or REJECTED status");
        }

        List<DocumentVersion> versions = versionRepository.findByDocumentIdOrderByVersionNumberDesc(id);
        DocumentVersion latestVersion = versions.isEmpty() ? null : versions.get(0);
        if (latestVersion == null) {
            throw new BadRequestException("Document has no version to submit for review");
        }

        // Find reviewer assigned to workspace
        String assignedReviewer = "reviewer";
        SystemUser reviewerUser = null;
        if (doc.getWorkspace() != null) {
            List<WorkspaceMember> reviewers = workspaceMemberRepository.findByWorkspaceAndMemberRole(doc.getWorkspace(), MemberRole.REVIEWER);
            if (!reviewers.isEmpty()) {
                reviewerUser = reviewers.get(0).getUser();
                assignedReviewer = reviewerUser.getUsername();
            }
        }
        if (reviewerUser == null) {
            reviewerUser = userRepository.findFirstByRole(UserRole.QUALITY_REVIEWER).orElse(null);
            if (reviewerUser != null) {
                assignedReviewer = reviewerUser.getUsername();
            } else {
                reviewerUser = userRepository.findAll().stream().findFirst().orElse(null);
            }
        }

        doc.setCurrentStatus(DocumentStatus.IN_REVIEW);
        doc = documentRepository.save(doc);

        latestVersion.setStatus("SUBMITTED");
        versionRepository.save(latestVersion);

        // Ensure only one review cycle per version, updating or creating as appropriate
        Optional<ReviewCycle> existingCycleOpt = reviewCycleRepository.findByVersion(latestVersion);
        if (existingCycleOpt.isPresent()) {
            ReviewCycle cycle = existingCycleOpt.get();
            cycle.setDecision(ReviewDecision.PENDING);
            cycle.setAssignedReviewer(reviewerUser);
            cycle.setReviewerUsername(assignedReviewer);
            cycle.setOpenedAt(LocalDateTime.now());
            cycle.setClosedAt(null);
            cycle.setFeedbackNotes(null);
            reviewCycleRepository.save(cycle);
        } else {
            ReviewCycle cycle = ReviewCycle.builder()
                    .version(latestVersion)
                    .assignedReviewer(reviewerUser)
                    .reviewerUsername(assignedReviewer)
                    .decision(ReviewDecision.PENDING)
                    .openedAt(LocalDateTime.now())
                    .build();
            reviewCycleRepository.save(cycle);
        }

        auditService.log(username, "VERSION_SUBMITTED", "Document", doc.getId(),
                "Submitted document for review: " + doc.getTitle());

        return mapToDto(doc);
    }

    @Transactional
    public DocumentResponseDto retractSubmission(Long id, String username) {
        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));

        SystemUser caller = userRepository.findByUsername(username).orElse(null);
        boolean isDirector = caller != null && caller.getRole() == UserRole.PROJECT_DIRECTOR;
        if (username != null && doc.getAuthorUsername() != null && !doc.getAuthorUsername().equalsIgnoreCase(username) && !isDirector) {
            throw new UnauthorizedException("You can only retract your own documents");
        }

        if (doc.getCurrentStatus() != DocumentStatus.IN_REVIEW) {
            throw new BadRequestException("Only documents in IN_REVIEW status can be retracted");
        }

        doc.setCurrentStatus(DocumentStatus.DRAFT);
        doc = documentRepository.save(doc);

        List<DocumentVersion> versions = versionRepository.findByDocumentIdOrderByVersionNumberDesc(id);
        if (!versions.isEmpty()) {
            DocumentVersion latest = versions.get(0);
            latest.setStatus("DRAFT");
            versionRepository.save(latest);
        }

        // Remove any undecided review cycles for this document
        List<ReviewCycle> pendingCycles = reviewCycleRepository.findPendingReviews()
                .stream()
                .filter(c -> c.getVersion() != null && c.getVersion().getDocument() != null && c.getVersion().getDocument().getId().equals(id))
                .collect(Collectors.toList());
        for (ReviewCycle cycle : pendingCycles) {
            reviewCycleRepository.delete(cycle);
        }

        auditService.log(username, "VERSION_RETRACTED", "Document", doc.getId(),
                "Retracted document from review: " + doc.getTitle());

        return mapToDto(doc);
    }

    @Transactional
    public DocumentResponseDto retractReview(Long id, String username) {
        return retractSubmission(id, username);
    }

    @Transactional
    public DocumentResponseDto archiveDocument(Long id, String username) {
        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));

        doc.setCurrentStatus(DocumentStatus.ARCHIVED);
        doc = documentRepository.save(doc);

        auditService.log(username, "DOCUMENT_ARCHIVED", "Document", doc.getId(),
                "Archived document: " + doc.getTitle());

        return mapToDto(doc);
    }

    private DocumentResponseDto mapToDto(Document doc) {
        return DocumentResponseDto.builder()
                .id(doc.getId())
                .title(doc.getTitle())
                .description(doc.getDescription())
                .currentStatus(doc.getCurrentStatus().name())
                .workspaceId(doc.getWorkspace() != null ? doc.getWorkspace().getId() : null)
                .workspaceName(doc.getWorkspace() != null ? doc.getWorkspace().getName() : null)
                .createdByUsername(doc.getAuthorUsername())
                .createdAt(doc.getCreatedAt())
                .updatedAt(doc.getUpdatedAt())
                .build();
    }
}