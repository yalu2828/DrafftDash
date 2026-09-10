// package com.example.demo.entity;

// import java.time.LocalDateTime;

// import org.hibernate.annotations.CreationTimestamp;

// import com.fasterxml.jackson.annotation.JsonIgnore;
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
// import jakarta.persistence.UniqueConstraint;
// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.NoArgsConstructor;

// @Entity
// @Table(name = "workspace_members",uniqueConstraints = @UniqueConstraint(columnNames = {"workspace_id","user_id"}))
// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
// public class WorkspaceMember {
//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;
//     @ManyToOne(fetch=FetchType.LAZY)
//     @JoinColumn(name = "workspace_id",nullable = false)
//     @JsonIgnore
//     private Workspace workspace;
//     @ManyToOne(fetch=FetchType.LAZY)
//     @JoinColumn(name = "user_id",nullable = false)
//     @JsonIgnore
//     private SystemUser user;
//     @Enumerated(EnumType.STRING)
//     @Column(name = "member_role",nullable = false,length = 50)
//     private MemberRole memberRole; 
//     @CreationTimestamp
//     private LocalDateTime joinedAt;
    
// }
package com.example.demo.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "workspace_members", uniqueConstraints = @UniqueConstraint(columnNames = {"workspace_id", "user_id"}))
public class WorkspaceMember {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "workspace_id", nullable = false)
    private Workspace workspace;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private SystemUser user;

    @Enumerated(EnumType.STRING)
    @Column(name = "member_role", nullable = false, length = 50)
    private MemberRole memberRole;

    @CreationTimestamp
    @Column(name = "joined_at", updatable = false)
    private LocalDateTime joinedAt;

    public WorkspaceMember() {}

    public WorkspaceMember(Long id, Workspace workspace, SystemUser user, MemberRole memberRole, LocalDateTime joinedAt) {
        this.id = id;
        this.workspace = workspace;
        this.user = user;
        this.memberRole = memberRole;
        this.joinedAt = joinedAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Workspace getWorkspace() { return workspace; }
    public void setWorkspace(Workspace workspace) { this.workspace = workspace; }

    public SystemUser getUser() { return user; }
    public void setUser(SystemUser user) { this.user = user; }

    public MemberRole getMemberRole() { return memberRole; }
    public void setMemberRole(MemberRole memberRole) { this.memberRole = memberRole; }

    // String overload
    public void setMemberRole(String roleStr) {
        if (roleStr != null) {
            try {
                this.memberRole = MemberRole.valueOf(roleStr.toUpperCase());
            } catch (Exception e) {
                this.memberRole = MemberRole.CREATOR;
            }
        }
    }

    public LocalDateTime getJoinedAt() { return joinedAt; }
    public void setJoinedAt(LocalDateTime joinedAt) { this.joinedAt = joinedAt; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private Workspace workspace;
        private SystemUser user;
        private MemberRole memberRole;
        private LocalDateTime joinedAt;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder workspace(Workspace workspace) { this.workspace = workspace; return this; }
        public Builder user(SystemUser user) { this.user = user; return this; }
        public Builder memberRole(MemberRole memberRole) { this.memberRole = memberRole; return this; }
        public Builder memberRole(String roleStr) {
            if (roleStr != null) {
                try {
                    this.memberRole = MemberRole.valueOf(roleStr.toUpperCase());
                } catch (Exception e) {
                    this.memberRole = MemberRole.CREATOR;
                }
            }
            return this;
        }
        public Builder joinedAt(LocalDateTime joinedAt) { this.joinedAt = joinedAt; return this; }

        public WorkspaceMember build() {
            return new WorkspaceMember(id, workspace, user, memberRole, joinedAt);
        }
    }
}