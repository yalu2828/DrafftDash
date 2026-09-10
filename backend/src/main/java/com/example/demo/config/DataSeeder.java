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

        // 1. Create Director User first (to satisfy Workspace owner foreign key)
        SystemUser director = SystemUser.builder()
                .username("director")
                .password(passwordEncoder.encode("director123"))
                .fullName("Alex Mercer (Director)")
                .email("director@draftdash.com")
                .role(UserRole.PROJECT_DIRECTOR)
                .build();
        director = userRepository.save(director);

        // 2. Create Default Workspaces per SRS
        Workspace ws1 = Workspace.builder()
                .name("Platform Operations")
                .description("Primary space for platform operations and security compliance.")
                .capacityLimit(15)
                .owner(director)
                .status(WorkspaceStatus.ACTIVE)
                .createdAt(LocalDateTime.now())
                .build();
        ws1 = workspaceRepository.save(ws1);

        Workspace ws2 = Workspace.builder()
                .name("Documentation Hub")
                .description("Central technical documentation repository.")
                .capacityLimit(20)
                .owner(director)
                .status(WorkspaceStatus.ACTIVE)
                .createdAt(LocalDateTime.now())
                .build();
        ws2 = workspaceRepository.save(ws2);

        // Assign director to primary workspace
        director.setWorkspace(ws1);
        userRepository.save(director);

        // 3. Create Other Demo Users per SRS
        SystemUser creator = SystemUser.builder()
                .username("creator")
                .password(passwordEncoder.encode("creator123"))
                .fullName("Taylor Brooks (Creator)")
                .email("creator@draftdash.com")
                .role(UserRole.CONTENT_CREATOR)
                .workspace(ws1)
                .build();

        SystemUser reviewer = SystemUser.builder()
                .username("reviewer")
                .password(passwordEncoder.encode("reviewer123"))
                .fullName("Morgan Lee (Reviewer)")
                .email("reviewer@draftdash.com")
                .role(UserRole.QUALITY_REVIEWER)
                .workspace(ws1)
                .build();

        SystemUser guest = SystemUser.builder()
                .username("guest")
                .password(passwordEncoder.encode("guest123"))
                .fullName("Observer Guest")
                .email("guest@draftdash.com")
                .role(UserRole.GUEST_OBSERVER)
                .workspace(ws1)
                .build();

        userRepository.save(creator);
        userRepository.save(reviewer);
        userRepository.save(guest);

        // Seed Workspace Memberships per SRS
        workspaceMemberRepository.save(WorkspaceMember.builder().workspace(ws1).user(director).memberRole("DIRECTOR").joinedAt(LocalDateTime.now()).build());
        workspaceMemberRepository.save(WorkspaceMember.builder().workspace(ws1).user(creator).memberRole("CREATOR").joinedAt(LocalDateTime.now()).build());
        workspaceMemberRepository.save(WorkspaceMember.builder().workspace(ws1).user(reviewer).memberRole("REVIEWER").joinedAt(LocalDateTime.now()).build());
        workspaceMemberRepository.save(WorkspaceMember.builder().workspace(ws1).user(guest).memberRole("OBSERVER").joinedAt(LocalDateTime.now()).build());

        workspaceMemberRepository.save(WorkspaceMember.builder().workspace(ws2).user(director).memberRole("DIRECTOR").joinedAt(LocalDateTime.now()).build());
        workspaceMemberRepository.save(WorkspaceMember.builder().workspace(ws2).user(creator).memberRole("CREATOR").joinedAt(LocalDateTime.now()).build());

        // 3. Create Sample Documents & Versions
        Document doc1 = Document.builder()
                .title("Zero-Trust Architecture Blueprint")
                .description("Detailed technical blueprint establishing identity verification, encrypted perimeters, and RBAC governance.")
                .createdBy(creator)
                .lastModifiedBy(creator)
                .authorUsername("creator")
                .currentStatus(DocumentStatus.DRAFT)
                .workspace(ws1)
                .build();
        doc1 = documentRepository.save(doc1);

        DocumentVersion v1 = DocumentVersion.builder()
                .document(doc1)
                .versionNumber(1)
                .commitMessage("Initial architectural draft covering perimeter firewalls and access gates")
                .contentDelta("# Zero-Trust Security Specification\n\n## 1. Overview\nThis document outlines our zero-trust access framework.")
                .author(creator)
                .authorUsername("creator")
                .status("DRAFT")
                .build();
        v1 = versionRepository.save(v1);

        // Sample document 2 in IN_REVIEW for reviewer testing
        Document doc2 = Document.builder()
                .title("Incident Response and Breach Mitigation Protocol")
                .description("Protocol detailing automated triage, threat containment, and forensic log preservation.")
                .createdBy(creator)
                .lastModifiedBy(creator)
                .authorUsername("creator")
                .currentStatus(DocumentStatus.IN_REVIEW)
                .workspace(ws1)
                .build();
        doc2 = documentRepository.save(doc2);

        DocumentVersion doc2v1 = DocumentVersion.builder()
                .document(doc2)
                .versionNumber(1)
                .commitMessage("Initial draft submitted for security review")
                .contentDelta("# Incident Response Protocol\n\n## Section 1: Triage SLA\nImmediate containment within 15 minutes.")
                .author(creator)
                .authorUsername("creator")
                .status("SUBMITTED")
                .build();
        doc2v1 = versionRepository.save(doc2v1);

        // 4. Create Review Cycle for doc2
        ReviewCycle cycle = ReviewCycle.builder()
                .version(doc2v1)
                .assignedReviewer(reviewer)
                .reviewerUsername("reviewer")
                .decision(ReviewDecision.PENDING)
                .openedAt(LocalDateTime.now().minusHours(1))
                .build();
        reviewCycleRepository.save(cycle);

        // 5. Sample Audit Logs
        auditLogRepository.save(AuditLog.builder()
                .actor(director)
                .username("director")
                .action("WORKSPACE_CREATED")
                .entityName("Workspace")
                .entityId(ws1.getId())
                .description("Created workspace " + ws1.getName())
                .timestamp(LocalDateTime.now().minusDays(1))
                .build());

        auditLogRepository.save(AuditLog.builder()
                .actor(creator)
                .username("creator")
                .action("DOCUMENT_CREATED")
                .entityName("Document")
                .entityId(doc1.getId())
                .description("Created document: " + doc1.getTitle())
                .timestamp(LocalDateTime.now().minusHours(4))
                .build());

        auditLogRepository.save(AuditLog.builder()
                .actor(creator)
                .username("creator")
                .action("VERSION_SUBMITTED")
                .entityName("Document")
                .entityId(doc1.getId())
                .description("Submitted document for quality review")
                .timestamp(LocalDateTime.now().minusHours(2))
                .build());

        System.out.println("DataSeeder: Database successfully populated with initial DraftDash demo data.");
    }
}