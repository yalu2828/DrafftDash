// package com.example.demo.config;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.boot.CommandLineRunner;
// import org.springframework.security.crypto.password.PasswordEncoder;
// import org.springframework.stereotype.Component;

// import com.example.demo.entity.MemberRole;
// import com.example.demo.entity.SystemUser;
// import com.example.demo.entity.UserRole;
// import com.example.demo.entity.Workspace;
// import com.example.demo.entity.WorkspaceMember;
// import com.example.demo.entity.WorkspaceStatus;
// import com.example.demo.repository.SystemUserRepository;
// import com.example.demo.repository.WorkspaceMemberRepository;
// import com.example.demo.repository.WorkspaceRepository;

// import lombok.extern.slf4j.Slf4j;

// @Component
// @Slf4j
// public class DataSeeder implements CommandLineRunner {

//     @Autowired
//     private SystemUserRepository userRepository;

//     @Autowired
//     private WorkspaceRepository workspaceRepository;

//     @Autowired
//     private WorkspaceMemberRepository workspaceMemberRepository;

//     @Autowired
//     private PasswordEncoder passwordEncoder;

//     @Override
//     public void run(String... args) {

//         if (userRepository.count() > 0) {
//             return;
//         }

//         SystemUser director = createUser(
//                 "director",
//                 "director@example.com",
//                 "director123",
//                 UserRole.PROJECT_DIRECTOR);

//         SystemUser creator = createUser(
//                 "creator",
//                 "creator@example.com",
//                 "creator123",
//                 UserRole.CONTENT_CREATOR);

//         SystemUser reviewer = createUser(
//                 "reviewer",
//                 "reviewer@example.com",
//                 "reviewer123",
//                 UserRole.QUALITY_REVIEWER);

//         SystemUser guest = createUser(
//                 "guest",
//                 "guest@example.com",
//                 "guest123",
//                 UserRole.GUEST_OBSERVER);

//         Workspace platformOperations = Workspace.builder()
//                 .name("Platform Operations")
//                 .description("Workspace for platform documents")
//                 .capacityLimit(25)
//                 .owner(director)
//                 .status(WorkspaceStatus.ACTIVE)
//                 .build();

//         workspaceRepository.save(platformOperations);

//         Workspace documentationHub = Workspace.builder()
//                 .name("Documentation Hub")
//                 .description("Workspace for technical documentation")
//                 .capacityLimit(25)
//                 .owner(director)
//                 .status(WorkspaceStatus.ACTIVE)
//                 .build();

//         workspaceRepository.save(documentationHub);

//         workspaceMemberRepository.save(
//                 WorkspaceMember.builder()
//                         .workspace(platformOperations)
//                         .user(creator)
//                         .memberRole(MemberRole.CREATOR)
//                         .build());

//         workspaceMemberRepository.save(
//                 WorkspaceMember.builder()
//                         .workspace(platformOperations)
//                         .user(reviewer)
//                         .memberRole(MemberRole.REVIEWER)
//                         .build());

//         workspaceMemberRepository.save(
//                 WorkspaceMember.builder()
//                         .workspace(platformOperations)
//                         .user(guest)
//                         .memberRole(MemberRole.OBSERVER)
//                         .build());

//         workspaceMemberRepository.save(
//                 WorkspaceMember.builder()
//                         .workspace(documentationHub)
//                         .user(creator)
//                         .memberRole(MemberRole.CREATOR)
//                         .build());

//         workspaceMemberRepository.save(
//                 WorkspaceMember.builder()
//                         .workspace(documentationHub)
//                         .user(reviewer)
//                         .memberRole(MemberRole.REVIEWER)
//                         .build());
//     }

//     private SystemUser createUser(
//             String username,
//             String email,
//             String password,
//             UserRole role) {

//         SystemUser user = new SystemUser();

//         user.setUsername(username);
//         user.setEmail(email);
//         user.setPasswordHash(passwordEncoder.encode(password));
//         user.setRole(role);
//         user.setActive(true);

//         return userRepository.save(user);
//     }
// }


package com.example.demo.config;

import com.example.demo.entity.*;
import com.example.demo.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataSeeder implements CommandLineRunner {

    private final SystemUserRepository userRepository;
    private final WorkspaceRepository workspaceRepository;
    private final DocumentRepository documentRepository;
    private final DocumentVersionRepository versionRepository;
    private final ReviewCycleRepository reviewCycleRepository;
    private final AuditLogRepository auditLogRepository;
    private final WorkspaceMemberRepository workspaceMemberRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(SystemUserRepository userRepository,
                      WorkspaceRepository workspaceRepository,
                      DocumentRepository documentRepository,
                      DocumentVersionRepository versionRepository,
                      ReviewCycleRepository reviewCycleRepository,
                      AuditLogRepository auditLogRepository,
                      WorkspaceMemberRepository workspaceMemberRepository,
                      PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.workspaceRepository = workspaceRepository;
        this.documentRepository = documentRepository;
        this.versionRepository = versionRepository;
        this.reviewCycleRepository = reviewCycleRepository;
        this.auditLogRepository = auditLogRepository;
        this.workspaceMemberRepository = workspaceMemberRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() > 0) return;

        // 1. Create Workspace
        Workspace ws = Workspace.builder()
                .name("Core Engineering Workspace")
                .description("Primary space for technical documentation, design specs, and security compliance.")
                .capacityLimit(15)
                .status("ACTIVE")
                .createdAt(LocalDateTime.now())
                .build();
        ws = workspaceRepository.save(ws);

        // 2. Create Users
        SystemUser director = SystemUser.builder()
                .username("director")
                .password(passwordEncoder.encode("director123"))
                .fullName("Alex Mercer (Director)")
                .email("director@enterprise.com")
                .role(UserRole.PROJECT_DIRECTOR)
                .workspace(ws)
                .build();

        SystemUser creator = SystemUser.builder()
                .username("creator")
                .password(passwordEncoder.encode("creator123"))
                .fullName("Taylor Brooks (Creator)")
                .email("creator@enterprise.com")
                .role(UserRole.CONTENT_CREATOR)
                .workspace(ws)
                .build();

        SystemUser reviewer = SystemUser.builder()
                .username("reviewer")
                .password(passwordEncoder.encode("reviewer123"))
                .fullName("Morgan Lee (Reviewer)")
                .email("reviewer@enterprise.com")
                .role(UserRole.QUALITY_REVIEWER)
                .workspace(ws)
                .build();

        SystemUser guest = SystemUser.builder()
                .username("guest")
                .password(passwordEncoder.encode("guest123"))
                .fullName("Observer Guest")
                .email("guest@enterprise.com")
                .role(UserRole.GUEST_OBSERVER)
                .workspace(ws)
                .build();

        userRepository.save(director);
        userRepository.save(creator);
        userRepository.save(reviewer);
        userRepository.save(guest);

        ws.setOwner(director);
        workspaceRepository.save(ws);

        // Seed Workspace Members
        workspaceMemberRepository.save(WorkspaceMember.builder().workspace(ws).user(director).memberRole("DIRECTOR").joinedAt(LocalDateTime.now()).build());
        workspaceMemberRepository.save(WorkspaceMember.builder().workspace(ws).user(creator).memberRole("CREATOR").joinedAt(LocalDateTime.now()).build());
        workspaceMemberRepository.save(WorkspaceMember.builder().workspace(ws).user(reviewer).memberRole("REVIEWER").joinedAt(LocalDateTime.now()).build());
        workspaceMemberRepository.save(WorkspaceMember.builder().workspace(ws).user(guest).memberRole("GUEST").joinedAt(LocalDateTime.now()).build());

        // 3. Create Sample Documents & Versions
        Document doc1 = Document.builder()
                .title("Zero-Trust Architecture Blueprint")
                .description("Detailed technical blueprint establishing identity verification, encrypted perimeters, and RBAC governance.")
                .authorUsername("creator")
                .currentStatus(DocumentStatus.IN_REVIEW)
                .workspace(ws)
                .build();
        doc1 = documentRepository.save(doc1);

        DocumentVersion v1 = DocumentVersion.builder()
                .document(doc1)
                .versionNumber(1)
                .commitMessage("Initial architectural draft covering perimeter firewalls and access gates")
                .contentDelta("# Zero-Trust Security Specification\n\n## 1. Overview\nThis document outlines our zero-trust access framework.")
                .authorUsername("creator")
                .status("DRAFT")
                .build();
        v1 = versionRepository.save(v1);

        DocumentVersion v2 = DocumentVersion.builder()
                .document(doc1)
                .versionNumber(2)
                .commitMessage("Added section on mTLS certificate mutual authentication and JWT rotation")
                .contentDelta("# Zero-Trust Security Specification\n\n## 1. Overview\nThis document outlines our zero-trust access framework.\n\n## 2. Mutual TLS & Token Policy\nAll endpoints enforce 256-bit symmetric authentication.")
                .authorUsername("creator")
                .status("SUBMITTED")
                .build();
        v2 = versionRepository.save(v2);

        // 4. Create Review Cycle for doc1 v2
        ReviewCycle cycle = ReviewCycle.builder()
                .version(v2)
                .reviewerUsername("reviewer")
                .decision("PENDING")
                .openedAt(LocalDateTime.now().minusHours(2))
                .build();
        reviewCycleRepository.save(cycle);

        // 5. Sample Audit Logs
        auditLogRepository.save(AuditLog.builder()
                .username("director")
                .action("WORKSPACE_CREATED")
                .entityName("Workspace")
                .entityId(ws.getId())
                .description("Created workspace " + ws.getName())
                .timestamp(LocalDateTime.now().minusDays(1))
                .build());

        auditLogRepository.save(AuditLog.builder()
                .username("creator")
                .action("DOCUMENT_CREATED")
                .entityName("Document")
                .entityId(doc1.getId())
                .description("Created document: " + doc1.getTitle())
                .timestamp(LocalDateTime.now().minusHours(4))
                .build());

        auditLogRepository.save(AuditLog.builder()
                .username("creator")
                .action("VERSION_SUBMITTED")
                .entityName("Document")
                .entityId(doc1.getId())
                .description("Submitted document for quality review")
                .timestamp(LocalDateTime.now().minusHours(2))
                .build());
    }
}