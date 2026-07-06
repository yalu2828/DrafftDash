package com.example.demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "document_versions",uniqueConstraints = @UniqueConstraint(columnNames = {document_id"}))
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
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
