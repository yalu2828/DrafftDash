package com.example.demo.repository;

import com.example.demo.entity.Document;
import com.example.demo.entity.DocumentStatus;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.Workspace;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DocumentRepository extends JpaRepository<Document, Long> {
    List<Document> findByWorkspace(Workspace workspace);
    List<Document> findByCreatedBy(SystemUser user);
    List<Document> findByCurrentStatus(DocumentStatus status);
    long countByCurrentStatus(DocumentStatus status);
    List<Document> findByWorkspaceIdAndCurrentStatus(Long workspaceId, DocumentStatus status);
    List<Document> findByWorkspaceId(Long workspaceId);
}