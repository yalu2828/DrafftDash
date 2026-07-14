package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.dto.VersionCompareDto;
import com.example.demo.dto.VersionRequestDto;
import com.example.demo.dto.VersionResponseDto;
import com.example.demo.entity.Document;
import com.example.demo.entity.DocumentStatus;
import com.example.demo.entity.DocumentVersion;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.VersionStatus;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.DocumentRepository;
import com.example.demo.repository.DocumentVersionRepository;
import com.example.demo.repository.ReviewCycleRepository;
import com.example.demo.repository.SystemUserRepository;

@Service
public class VersionService {

    @Autowired
    DocumentVersionRepository documentVersionRepository;

    @Autowired
    DocumentRepository documentRepository;

    @Autowired
    SystemUserRepository systemUserRepository;

    @Autowired
    ReviewCycleRepository reviewCycleRepository;

   public VersionResponseDto saveDraftVersion(VersionRequestDto dto,String username) throws ResourceNotFoundException
   {
       Document document=documentRepository.findById(dto.getDocumentId()).orElseThrow(()-> new ResourceNotFoundException("Document Not Found"));

       SystemUser user=systemUserRepository.findByUsername(username).orElseThrow(()->new ResourceNotFoundException("User not found"));

       if(!(document.getCurrentStatus()==DocumentStatus.DRAFT || document.getCurrentStatus()==DocumentStatus.REJECTED))
       {
        throw new RuntimeException("Cannot create version");
       }

       int versionNumber=documentVersionRepository.countByDocument(document)+1;

       DocumentVersion version=new DocumentVersion();

       version.setDocument(document);
       version.setVersionNumber(versionNumber);
       version.setContentDelta(dto.getContentDelta());
       version.setCommitMessage(dto.getCommitMessage());
       version.setVersionStatus(VersionStatus.DRAFT);
       version.setAuthor(user);

       version=documentVersionRepository.save(version);

       document.setLastModifiedBy(user);
       documentRepository.save(document);

       VersionResponseDto response=new VersionResponseDto();

       response.setId(version.getId());
       response.setDocumentId(document.getId());
       response.setDocumentTitle(document.getTitle());
       response.setVersionNumber(version.getVersionNumber());
       response.setContentDelta(version.getContentDelta());
       response.setCommitMessage(version.getCommitMessage());
       response.setVersionStatus(version.getVersionStatus());
       response.setAuthorUsername(user.getUsername());
       response.setCreatedAt(version.getCreatedAt());

       return response;

   }

   public List<VersionResponseDto> getVersionHistory(Long docId) throws ResourceNotFoundException
   {
       Document document=documentRepository.findById(docId).orElseThrow(()-> new ResourceNotFoundException("Document Not Found"));

       List<DocumentVersion> versions=documentVersionRepository.findByDocumentOrderByVersionNumberDesc(document);

       List<VersionResponseDto> list=new ArrayList<>();

       for(DocumentVersion version:versions)
       {
        VersionResponseDto dto=new VersionResponseDto();

        dto.setId(version.getId());
        dto.setDocumentId(document.getId());
        dto.setDocumentTitle(document.getTitle());
        dto.setVersionNumber(version.getVersionNumber());
        dto.setCommitMessage(version.getCommitMessage());
        dto.setContentDelta(version.getContentDelta());
        dto.setVersionStatus(version.getVersionStatus());
        dto.setAuthorUsername(version.getAuthor().getUsername());
        dto.setCreatedAt(version.getCreatedAt());
        
        reviewCycleRepository.findByVersion(version).ifPresent(review->{

            dto.setReviewDecision(review.getDecision());
            dto.setReviewerUsername(review.getAssignedReviewer().getUsername());

        });
        list.add(dto);

       }
       return list;

   }

   public VersionResponseDto getVersionById(Long versionId) throws ResourceNotFoundException
   {

    DocumentVersion version=documentVersionRepository.findById(versionId).orElseThrow(()-> new ResourceNotFoundException("Version new Found"));

    VersionResponseDto dto=new VersionResponseDto();

    dto.setId(version.getId());
    dto.setDocumentId(version.getDocument().getId());
    dto.setDocumentTitle(version.getDocument().getTitle());
    dto.setVersionNumber(version.getVersionNumber());
    dto.setContentDelta(version.getContentDelta());
    dto.setCommitMessage(version.getCommitMessage());
    dto.setVersionStatus(version.getVersionStatus());
    dto.setAuthorUsername(version.getAuthor().getUsername());
    dto.setCreatedAt(version.getCreatedAt());

    reviewCycleRepository.findByVersion(version).ifPresent(review->{
        dto.setReviewDecision(review.getDecision());
        dto.setReviewerUsername(review.getAssignedReviewer().getUsername());
    });

    return dto;
   }

   public VersionCompareDto compareVersions(Long docId,int v1,int v2) throws ResourceNotFoundException
   {
      List<DocumentVersion> versions=documentVersionRepository.findTwoVersions(docId, v1, v2);

      if(versions.size()!=2)
      {
        throw new ResourceNotFoundException("Versions not found");
      }

      DocumentVersion versionA=versions.get(0);
      DocumentVersion versionB=versions.get(1);

      int wordCountA=versionA.getContentDelta().trim().split("\\s+").length;
      int wordCountB=versionB.getContentDelta().trim().split("\\s+").length;

       VersionRequestDto dtoA= new VersionRequestDto();
       dtoA.setDocumentId(docId);

       dtoA.setContentDelta(versionA.getContentDelta());
       dtoA.setCommitMessage(versionA.getCommitMessage());

       VersionRequestDto dtoB= new VersionRequestDto();
       dtoB.setDocumentId(docId);

       dtoB.setContentDelta(versionB.getContentDelta());
       dtoB.setCommitMessage(versionB.getCommitMessage());

       VersionCompareDto response=new VersionCompareDto();

       response.setVersionA(dtoA);
       response.setVersionB(dtoB);
       response.setWordCountA(wordCountA);
       response.setWordCountB(wordCountB);

       response.setWordCountDelta(Math.abs(wordCountA-wordCountB));
       if(wordCountA==0){
        response.setChangePercentage(0);
       }
       else{
        response.setChangePercentage(Math.abs(wordCountA-wordCountB)*100.0/wordCountA);
       }

       return response;

       
   }



    
    
}
