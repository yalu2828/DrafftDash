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
    public DocumentVersion(Long id, String document, int versionNumber, String contentDelta, String commitMessage) {
        this.id = id;
        this.document = document;
        this.versionNumber = versionNumber;
        this.contentDelta = contentDelta;
        this.commitMessage = commitMessage;
    }
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public String getDocument() {
        return document;
    }
    public void setDocument(String document) {
        this.document = document;
    }
    public int getVersionNumber() {
        return versionNumber;
    }
    public void setVersionNumber(int versionNumber) {
        this.versionNumber = versionNumber;
    }
    public String getContentDelta() {
        return contentDelta;
    }
    public void setContentDelta(String contentDelta) {
        this.contentDelta = contentDelta;
    }
    public String getCommitMessage() {
        return commitMessage;
    }
    public void setCommitMessage(String commitMessage) {
        this.commitMessage = commitMessage;
    }
    
    

    
}
