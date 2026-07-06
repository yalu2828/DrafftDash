package com.example.demo.entity;

import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "document_versions",uniqueConstraints = @UniqueConstraint(columnNames = {"document_id","version_number"}))
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DocumentVersion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "document_id",nullable = false)
    private Document document;
    @Column(name="version_number",nullable = false)
    private int versionNumber;
    @Column(name = "content_delta",columnDefinition = "LONGTEXT",nullable = false)
    private String contentDelta;
    @Column(name = "commit_message",length = 500)
    private String commitMessage;
    @Enumerated(EnumType.STRING)
    @Column(name = "version_status",nullable = false,length = 50)
    private VersionStatus versionStatus;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "author_id",nullable = false)
    private SystemUser author;
    @CreationTimestamp
    private LocalDateTime createdAt;
    
}
