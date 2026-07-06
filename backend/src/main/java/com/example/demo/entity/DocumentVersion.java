package com.example.demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "document_versions")
@Data
@NoArgsConstructor
@AllArgsConstructor
@
public class DocumentVersion {
    @Id
    private Long id;
    @Lob
    private String document;
    private int versionNumber;
    @Lob
    private String contentDelta;
    private String commitMessage;
    
}
