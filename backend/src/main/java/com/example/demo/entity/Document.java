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
    // @Enumerated(EnumType.STRING)
    // private DocumentStatus currentStatus;
    
}
