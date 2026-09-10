package com.example.demo.config;

import com.example.demo.entity.*;
import com.example.demo.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final SystemUserRepository userRepository;
    private final WorkspaceRepository workspaceRepository;
    private final WorkspaceMemberRepository memberRepository;

    @Override
    public void run(String... args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        // Check if director user already exists with working credentials
        if (userRepository.findByUsername("director").isEmpty()) {
            log.info("DraftDash: Seeding demo accounts and workspaces...");

            SystemUser director = userRepository.save(SystemUser.builder()
                    .username("director")
                    .email("director@draftdash.com")
                    .passwordHash(encoder.encode("director123"))
                    .role(UserRole.PROJECT_DIRECTOR)
                    .isActive(true)
                    .build());

            SystemUser creator = userRepository.save(SystemUser.builder()
                    .username("creator")
                    .email("creator@draftdash.com")
                    .passwordHash(encoder.encode("creator123"))
                    .role(UserRole.CONTENT_CREATOR)
                    .isActive(true)
                    .build());

            SystemUser reviewer = userRepository.save(SystemUser.builder()
                    .username("reviewer")
                    .email("reviewer@draftdash.com")
                    .passwordHash(encoder.encode("reviewer123"))
                    .role(UserRole.QUALITY_REVIEWER)
                    .isActive(true)
                    .build());

            SystemUser guest = userRepository.save(SystemUser.builder()
                    .username("guest")
                    .email("guest@draftdash.com")
                    .passwordHash(encoder.encode("guest123"))
                    .role(UserRole.GUEST_OBSERVER)
                    .isActive(true)
                    .build());

            Workspace ops = workspaceRepository.save(Workspace.builder()
                    .name("Platform Operations")
                    .description("Core operational workflows & configuration documents")
                    .capacityLimit(15)
                    .owner(director)
                    .status(WorkspaceStatus.ACTIVE)
                    .build());

            Workspace hub = workspaceRepository.save(Workspace.builder()
                    .name("Documentation Hub")
                    .description("Public guidelines, API specifications, and architectural blueprints")
                    .capacityLimit(20)
                    .owner(director)
                    .status(WorkspaceStatus.ACTIVE)
                    .build());

            memberRepository.save(WorkspaceMember.builder().workspace(ops).user(director).memberRole(MemberRole.CREATOR).build());
            memberRepository.save(WorkspaceMember.builder().workspace(ops).user(creator).memberRole(MemberRole.CREATOR).build());
            memberRepository.save(WorkspaceMember.builder().workspace(ops).user(reviewer).memberRole(MemberRole.REVIEWER).build());

            memberRepository.save(WorkspaceMember.builder().workspace(hub).user(director).memberRole(MemberRole.CREATOR).build());
            memberRepository.save(WorkspaceMember.builder().workspace(hub).user(creator).memberRole(MemberRole.CREATOR).build());
            memberRepository.save(WorkspaceMember.builder().workspace(hub).user(reviewer).memberRole(MemberRole.REVIEWER).build());
            memberRepository.save(WorkspaceMember.builder().workspace(hub).user(guest).memberRole(MemberRole.OBSERVER).build());

            log.info("DraftDash: Seeding completed successfully.");
        }
    }
}