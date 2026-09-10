// // package com.example.demo.entity;

// // import java.time.LocalDateTime;
// // import java.util.Collection;
// // import java.util.List;

// // import org.hibernate.annotations.CreationTimestamp;
// // import org.springframework.security.core.GrantedAuthority;
// // import org.springframework.security.core.authority.SimpleGrantedAuthority;
// // import org.springframework.security.core.userdetails.UserDetails;

// // import jakarta.persistence.Column;
// // import jakarta.persistence.Entity;
// // import jakarta.persistence.EnumType;
// // import jakarta.persistence.Enumerated;
// // import jakarta.persistence.GeneratedValue;
// // import jakarta.persistence.GenerationType;
// // import jakarta.persistence.Id;
// // import jakarta.persistence.Table;
// // import lombok.AllArgsConstructor;
// // import lombok.Builder;
// // import lombok.Data;
// // import lombok.NoArgsConstructor;

// // @Entity
// // @Table(name = "system_users")
// // @NoArgsConstructor
// // @AllArgsConstructor
// // @Builder
// // @Data
// // public class SystemUser implements UserDetails{
// //     @Id
// //     @GeneratedValue(strategy = GenerationType.IDENTITY)
// //     private Long id;
// //     @Column(unique = true, nullable = false)
// //     private String username;
// //     @Column(unique = true,nullable = false)
// //     private String email;
// //     @Column(name = "password_hash",nullable = false)
// //     private String passwordHash;
// //     @Enumerated(EnumType.STRING)
// //     @Column(nullable = false,length = 50)
// //     private UserRole role;
// //     private boolean isActive;
// //     @CreationTimestamp
// //     private LocalDateTime createdAt;

// //     @Override
// //     public Collection<? extends GrantedAuthority> getAuthorities()
// //     {
// //         return List.of(new SimpleGrantedAuthority("ROLE_"+role.name()));
// //     }

// //     @Override
// //     public String getPassword()
// //     {
// //         return passwordHash;
// //     }

// //     @Override
// //     public String getUsername()
// //     {
// //         return username;
// //     }

// //     @Override
// //     public boolean isAccountNonExpired()
// //     {
// //         return true;
// //     }

// //     @Override
// //     public boolean isAccountNonLocked()
// //     {
// //         return true;
// //     }

// //     @Override
// //     public boolean isCredentialsNonExpired()
// //     {
// //         return true;
// //     }

// //     @Override
// //     public boolean isEnabled()
// //     {
// //         return isActive;
// //     }
   
    
// // }
// package com.example.demo.entity;

// import com.fasterxml.jackson.annotation.JsonIgnore;
// import jakarta.persistence.*;
// import org.hibernate.annotations.CreationTimestamp;

// import java.time.LocalDateTime;

// @Entity
// @Table(name = "system_users")
// public class SystemUser {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     @Column(unique = true, nullable = false)
//     private String username;

//     @Column(unique = true, nullable = false)
//     private String email;

//     @JsonIgnore
//     @Column(name = "password_hash", nullable = false)
//     private String passwordHash;

//     @Enumerated(EnumType.STRING)
//     @Column(nullable = false, length = 50)
//     private UserRole role;

//     @Column(name = "is_active", nullable = false)
//     private boolean isActive = true;

//     private String fullName;

//     @ManyToOne(fetch = FetchType.LAZY)
//     @JoinColumn(name = "workspace_id")
//     @JsonIgnore
//     private Workspace workspace;

//     @CreationTimestamp
//     @Column(name = "created_at", updatable = false)
//     private LocalDateTime createdAt;

//     public SystemUser() {}

//     public SystemUser(Long id, String username, String email, String passwordHash, UserRole role, boolean isActive, String fullName, Workspace workspace, LocalDateTime createdAt) {
//         this.id = id;
//         this.username = username;
//         this.email = email;
//         this.passwordHash = passwordHash;
//         this.role = role;
//         this.isActive = isActive;
//         this.fullName = fullName;
//         this.workspace = workspace;
//         this.createdAt = createdAt;
//     }

//     public Long getId() { return id; }
//     public void setId(Long id) { this.id = id; }

//     public String getUsername() { return username; }
//     public void setUsername(String username) { this.username = username; }

//     public String getEmail() { return email; }
//     public void setEmail(String email) { this.email = email; }

//     public String getPasswordHash() { return passwordHash; }
//     public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }

//     // Backward compatibility aliases
//     public String getPassword() { return passwordHash; }
//     public void setPassword(String password) { this.passwordHash = password; }

//     public UserRole getRole() { return role; }
//     public void setRole(UserRole role) { this.role = role; }

//     public boolean isActive() { return isActive; }
//     public void setActive(boolean active) { isActive = active; }

//     public String getFullName() { return fullName; }
//     public void setFullName(String fullName) { this.fullName = fullName; }

//     public Workspace getWorkspace() { return workspace; }
//     public void setWorkspace(Workspace workspace) { this.workspace = workspace; }

//     public LocalDateTime getCreatedAt() { return createdAt; }
//     public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

//     public static Builder builder() { return new Builder(); }

//     public static class Builder {
//         private Long id;
//         private String username;
//         private String email;
//         private String passwordHash;
//         private UserRole role;
//         private boolean isActive = true;
//         private String fullName;
//         private Workspace workspace;
//         private LocalDateTime createdAt;

//         public Builder id(Long id) { this.id = id; return this; }
//         public Builder username(String username) { this.username = username; return this; }
//         public Builder email(String email) { this.email = email; return this; }
//         public Builder passwordHash(String passwordHash) { this.passwordHash = passwordHash; return this; }
//         public Builder password(String password) { this.passwordHash = password; return this; }
//         public Builder role(UserRole role) { this.role = role; return this; }
//         public Builder isActive(boolean isActive) { this.isActive = isActive; return this; }
//         public Builder fullName(String fullName) { this.fullName = fullName; return this; }
//         public Builder workspace(Workspace workspace) { this.workspace = workspace; return this; }
//         public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

//         public SystemUser build() {
//             return new SystemUser(id, username, email, passwordHash, role, isActive, fullName, workspace, createdAt);
//         }
//     }
// }

package com.example.demo.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;

@Entity
@Table(name = "system_users")
public class SystemUser implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(unique = true, nullable = false)
    private String email;

    @JsonIgnore
    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private UserRole role;

    @Column(name = "is_active")
    private boolean isActive = true;

    private String fullName;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "workspace_id")
    @JsonIgnore
    private Workspace workspace;

    @CreationTimestamp
    private LocalDateTime createdAt;

    public SystemUser() {}

    // ---------- Getters & Setters ----------

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    @Override
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    @Override
    public String getPassword() { return passwordHash; }
    public void setPassword(String password) { this.passwordHash = password; }

    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }

    public UserRole getRole() { return role; }
    public void setRole(UserRole role) { this.role = role; }

    public boolean isActive() { return isActive; }
    public void setActive(boolean active) { this.isActive = active; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public Workspace getWorkspace() { return workspace; }
    public void setWorkspace(Workspace workspace) { this.workspace = workspace; }

    public LocalDateTime getCreatedAt() { return createdAt; }

    // ---------- Spring Security ----------

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
    }

    @Override
    public boolean isAccountNonExpired() { return true; }

    @Override
    public boolean isAccountNonLocked() { return true; }

    @Override
    public boolean isCredentialsNonExpired() { return true; }

    @Override
    public boolean isEnabled() { return isActive; }

    // ---------- Builder ----------

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final SystemUser user = new SystemUser();

        public Builder id(Long id) { user.setId(id); return this; }
        public Builder username(String username) { user.setUsername(username); return this; }
        public Builder email(String email) { user.setEmail(email); return this; }
        public Builder password(String password) { user.setPassword(password); return this; }
        public Builder passwordHash(String passwordHash) { user.setPasswordHash(passwordHash); return this; }
        public Builder role(UserRole role) { user.setRole(role); return this; }
        public Builder fullName(String fullName) { user.setFullName(fullName); return this; }
        public Builder workspace(Workspace workspace) { user.setWorkspace(workspace); return this; }
        public Builder isActive(boolean active) { user.setActive(active); return this; }

        public SystemUser build() { return user; }
    }
}