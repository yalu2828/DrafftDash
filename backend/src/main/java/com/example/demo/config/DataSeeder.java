package com.example.demo.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.example.demo.entity.MemberRole;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.UserRole;
import com.example.demo.entity.Workspace;
import com.example.demo.entity.WorkspaceMember;
import com.example.demo.entity.WorkspaceStatus;
import com.example.demo.repository.SystemUserRepository;
import com.example.demo.repository.WorkspaceMemberRepository;
import com.example.demo.repository.WorkspaceRepository;

import lombok.extern.slf4j.Slf4j;

@Component
@Slf4j
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private SystemUserRepository userRepository;

    @Autowired
    private WorkspaceRepository workspaceRepository;

    @Autowired
    private WorkspaceMemberRepository workspaceMemberRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {

        if (userRepository.count() > 0) {
            return;
        }

        SystemUser director = createUser(
                "director",
                "director@example.com",
                "director123",
                UserRole.PROJECT_DIRECTOR);

        SystemUser creator = createUser(
                "creator",
                "creator@example.com",
                "creator123",
                UserRole.CONTENT_CREATOR);

        SystemUser reviewer = createUser(
                "reviewer",
                "reviewer@example.com",
                "reviewer123",
                UserRole.QUALITY_REVIEWER);

        SystemUser guest = createUser(
                "guest",
                "guest@example.com",
                "guest123",
                UserRole.GUEST_OBSERVER);

        Workspace platformOperations = Workspace.builder()
                .name("Platform Operations")
                .description("Workspace for platform documents")
                .capacityLimit(25)
                .owner(director)
                .status(WorkspaceStatus.ACTIVE)
                .build();

        workspaceRepository.save(platformOperations);

        Workspace documentationHub = Workspace.builder()
                .name("Documentation Hub")
                .description("Workspace for technical documentation")
                .capacityLimit(25)
                .owner(director)
                .status(WorkspaceStatus.ACTIVE)
                .build();

        workspaceRepository.save(documentationHub);

        workspaceMemberRepository.save(
                WorkspaceMember.builder()
                        .workspace(platformOperations)
                        .user(creator)
                        .memberRole(MemberRole.CREATOR)
                        .build());

        workspaceMemberRepository.save(
                WorkspaceMember.builder()
                        .workspace(platformOperations)
                        .user(reviewer)
                        .memberRole(MemberRole.REVIEWER)
                        .build());

        workspaceMemberRepository.save(
                WorkspaceMember.builder()
                        .workspace(platformOperations)
                        .user(guest)
                        .memberRole(MemberRole.OBSERVER)
                        .build());

        workspaceMemberRepository.save(
                WorkspaceMember.builder()
                        .workspace(documentationHub)
                        .user(creator)
                        .memberRole(MemberRole.CREATOR)
                        .build());

        workspaceMemberRepository.save(
                WorkspaceMember.builder()
                        .workspace(documentationHub)
                        .user(reviewer)
                        .memberRole(MemberRole.REVIEWER)
                        .build());
    }

    private SystemUser createUser(
            String username,
            String email,
            String password,
            UserRole role) {

        SystemUser user = new SystemUser();

        user.setUsername(username);
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(password));
        user.setRole(role);
        user.setActive(true);

        return userRepository.save(user);
    }
}