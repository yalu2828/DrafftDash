package com.example.demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "documents")
public class Document {

    @Id
    private Long id;
    private String title;
    @Enumerated(EnumType.STRING)
    private DocumentStatus currentStatus;
    public Document() {
    }
    public Document(Long id, String title, DocumentStatus currentStatus) {
        this.id = id;
        this.title = title;
        this.currentStatus = currentStatus;
    }
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public String getTitle() {
        return title;
    }
    public void setTitle(String title) {
        this.title = title;
    }
    public DocumentStatus getCurrentStatus() {
        return currentStatus;
    }
    public void setCurrentStatus(DocumentStatus currentStatus) {
        this.currentStatus = currentStatus;
    }

    
    
    
}
