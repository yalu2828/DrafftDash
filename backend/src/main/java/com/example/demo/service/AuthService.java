package com.example.demo.service;

import com.example.demo.dto.AuthRequestDto;
import com.example.demo.dto.AuthResponseDto;
import com.example.demo.dto.RegisterDto;
import com.example.demo.entity.AuditActionType;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.UserRole;
import com.example.demo.exception.BusinessValidationException;
import com.example.demo.repository.SystemUserRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AuthService {

    private final SystemUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuditLogService auditLogService;

    public AuthService(SystemUserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService,
                       AuditLogService auditLogService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.auditLogService = auditLogService;
    }

    @Transactional
    public AuthResponseDto register(RegisterDto dto) {
        if (userRepository.existsByUsername(dto.getUsername())) {
            throw new BusinessValidationException("Username already exists: " + dto.getUsername());
        }
        if (dto.getEmail() != null && userRepository.existsByEmail(dto.getEmail())) {
            throw new BusinessValidationException("Email already exists: " + dto.getEmail());
        }

        UserRole role = dto.getRole() != null ? dto.getRole() : UserRole.CONTENT_CREATOR;

        SystemUser user = SystemUser.builder()
                .username(dto.getUsername())
                .email(dto.getEmail())
                .password(passwordEncoder.encode(dto.getPassword()))
                .role(role)
                .fullName(dto.getUsername())
                .build();
        user = userRepository.save(user);

        String token = jwtService.generateToken(user.getUsername(), user.getRole().name());
        auditLogService.recordAction(user.getId(), AuditActionType.WORKSPACE_CREATED, "SystemUser", user.getId(), "New user registered: " + user.getUsername());

        return AuthResponseDto.builder()
                .token(token)
                .auth_token(token)
                .username(user.getUsername())
                .role(user.getRole().name())
                .userId(user.getId())
                .build();
    }

    public AuthResponseDto authenticate(AuthRequestDto dto) {
        SystemUser user = userRepository.findByUsername(dto.getUsername())
                .orElseThrow(() -> new BadCredentialsException("Invalid username or password"));

        if (!passwordEncoder.matches(dto.getPassword(), user.getPassword())) {
            throw new BadCredentialsException("Invalid username or password");
        }

        String token = jwtService.generateToken(user.getUsername(), user.getRole().name());
        auditLogService.recordAction(user.getId(), AuditActionType.WORKSPACE_CREATED, "SystemUser", user.getId(), "User logged in: " + user.getUsername());

        return AuthResponseDto.builder()
                .token(token)
                .auth_token(token)
                .username(user.getUsername())
                .role(user.getRole().name())
                .userId(user.getId())
                .build();
    }

    @PreAuthorize("hasAuthority('PROJECT_DIRECTOR')")
    public List<SystemUser> listAllUsers() {
        return userRepository.findAll();
    }
}