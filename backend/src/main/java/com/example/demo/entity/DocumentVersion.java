package com.example.demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;

@Entity
@Table(name = "document_versions")
public class DocumentVersion {
    @Id
    private Long id;
    @Lob
    private String document;
    private int versionNumber;
    @Lob
    private String contentDelta;
    private String commitMessage;
    public DocumentVersion() {
    }
    
    

    
}
