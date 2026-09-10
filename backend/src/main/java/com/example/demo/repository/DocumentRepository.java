// package com.example.demo.repository;

// import java.util.List;

// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.stereotype.Repository;

// import com.example.demo.entity.Document;
// import com.example.demo.entity.DocumentStatus;
// import com.example.demo.entity.SystemUser;
// import com.example.demo.entity.Workspace;

// @Repository
// public interface DocumentRepository extends JpaRepository<Document,Long>{
//     List<Document> findByWorkspace(Workspace workspace);
//     List<Document> findByCreatedBy(SystemUser user);
//     List<Document> findByCurrentStatus(DocumentStatus status);
//     Long countByCurrentStatus(DocumentStatus status);
//     List<Document> findByWorkspaceIdAndCurrentStatus(Long wsId,DocumentStatus status);
//     List<Document> findByWorkspaceId(Long wsId);

     
// } 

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
    List<Document> findByWorkspaceId(Long workspaceId);
    List<Document> findByCreatedBy(SystemUser createdBy);
    List<Document> findByAuthorUsername(String authorUsername);
    List<Document> findByCurrentStatus(DocumentStatus currentStatus);
    long countByCurrentStatus(DocumentStatus currentStatus);
    List<Document> findByWorkspaceIdAndCurrentStatus(Long workspaceId, DocumentStatus currentStatus);
}