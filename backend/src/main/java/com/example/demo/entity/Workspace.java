// package com.example.demo.entity;

// import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

// import jakarta.persistence.Column;
// import jakarta.persistence.Entity;
// import jakarta.persistence.EnumType;
// import jakarta.persistence.Enumerated;
// import jakarta.persistence.FetchType;
// import jakarta.persistence.GeneratedValue;
// import jakarta.persistence.GenerationType;
// import jakarta.persistence.Id;
// import jakarta.persistence.JoinColumn;
// import jakarta.persistence.ManyToOne;
// import jakarta.persistence.Table;
// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.NoArgsConstructor;

// @Entity
// @Table(name = "workspaces")
// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
// public class Workspace {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;
//     @Column(nullable = false)
//     private String name;
//     private String description;
//     @Column(name = "capacity_limit",nullable = false)
//     private int capacityLimit;
//     @ManyToOne(fetch = FetchType.LAZY)
//     @JoinColumn(name = "owner_id",nullable = false)
//     private SystemUser owner;
//     @Enumerated(EnumType.STRING)
//     @Column(nullable = false,length = 50)
//     private WorkspaceStatus status;

    
// }
package com.example.demo.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "workspaces")
public class Workspace {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(length = 1000)
    private String description;

    @Column(name = "capacity_limit", nullable = false)
    private int capacityLimit = 10;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id", nullable = false)
    private SystemUser owner;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private WorkspaceStatus status = WorkspaceStatus.ACTIVE;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "workspace", cascade = CascadeType.ALL, orphanRemoval = false)
    @JsonIgnore
    private List<SystemUser> users = new ArrayList<>();

    @OneToMany(mappedBy = "workspace", cascade = CascadeType.ALL, orphanRemoval = false)
    @JsonIgnore
    private List<Document> documents = new ArrayList<>();

    public Workspace() {}

    public Workspace(Long id, String name, String description, int capacityLimit, SystemUser owner, WorkspaceStatus status, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.capacityLimit = capacityLimit;
        this.owner = owner;
        this.status = status != null ? status : WorkspaceStatus.ACTIVE;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public int getCapacityLimit() { return capacityLimit; }
    public void setCapacityLimit(int capacityLimit) { this.capacityLimit = capacityLimit; }

    public SystemUser getOwner() { return owner; }
    public void setOwner(SystemUser owner) { this.owner = owner; }

    public WorkspaceStatus getStatus() { return status; }
    public void setStatus(WorkspaceStatus status) { this.status = status; }

    // String overload for status
    public void setStatus(String statusStr) {
        if (statusStr != null) {
            try {
                this.status = WorkspaceStatus.valueOf(statusStr.toUpperCase());
            } catch (Exception e) {
                this.status = WorkspaceStatus.ACTIVE;
            }
        }
    }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public List<SystemUser> getUsers() { return users; }
    public void setUsers(List<SystemUser> users) { this.users = users; }

    public List<Document> getDocuments() { return documents; }
    public void setDocuments(List<Document> documents) { this.documents = documents; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String name;
        private String description;
        private int capacityLimit = 10;
        private SystemUser owner;
        private WorkspaceStatus status = WorkspaceStatus.ACTIVE;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder name(String name) { this.name = name; return this; }
        public Builder description(String description) { this.description = description; return this; }
        public Builder capacityLimit(int capacityLimit) { this.capacityLimit = capacityLimit; return this; }
        public Builder owner(SystemUser owner) { this.owner = owner; return this; }
        public Builder status(WorkspaceStatus status) { this.status = status; return this; }
        public Builder status(String statusStr) {
            if (statusStr != null) {
                try {
                    this.status = WorkspaceStatus.valueOf(statusStr.toUpperCase());
                } catch (Exception e) {
                    this.status = WorkspaceStatus.ACTIVE;
                }
            }
            return this;
        }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public Builder updatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public Workspace build() {
            return new Workspace(id, name, description, capacityLimit, owner, status, createdAt, updatedAt);
        }
    }
}