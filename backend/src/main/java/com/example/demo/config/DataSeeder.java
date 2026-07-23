package com.example.demo.config;

import com.example.demo.entity.SystemUser;
import com.example.demo.entity.UserRole;
import com.example.demo.repository.SystemUserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final SystemUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {

        if (userRepository.count() > 0) {
            log.info("Users already exist. Skipping data seeding.");
            return;
        }

        createUser(
                "director",
                "director@example.com",
                "director123",
                UserRole.PROJECT_DIRECTOR
        );

        createUser(
                "creator",
                "creator@example.com",
                "creator123",
                UserRole.CONTENT_CREATOR
        );

        createUser(
                "reviewer",
                "reviewer@example.com",
                "reviewer123",
                UserRole.QUALITY_REVIEWER
        );

        createUser(
                "guest",
                "guest@example.com",
                "guest123",
                UserRole.GUEST_OBSERVER
        );

        log.info("Default users seeded successfully.");
    }

    private void createUser(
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

        userRepository.save(user);

        log.info("{} created successfully.", username);
    }
}