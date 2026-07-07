package com.example.demo.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.Document;
import com.example.demo.entity.DocumentVersion;

@Repository
public interface DocumentVersionRepository extends JpaRepository<DocumentVersion,Long>{
    List<DocumentVersion> findByDocumentOrderByVersionNumberDesc(Document document);
    Optional<DocumentVersion> findTopByDocumentOrderByVersionNumberDesc(Document document);
    int countByDocument(Document document);
    List<DocumentVersion> findByAuthor

    
} 
