// package com.example.demo.service;

// import com.example.demo.dto.AuthRequestDto;
// import com.example.demo.dto.AuthResponseDto;
// import com.example.demo.dto.RegisterDto;
// import com.example.demo.entity.SystemUser;
// import com.example.demo.exception.BusinessValidationException;
// import com.example.demo.repository.SystemUserRepository;
// import lombok.RequiredArgsConstructor;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.security.authentication.AuthenticationManager;
// import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
// import org.springframework.security.core.userdetails.UserDetails;
// import org.springframework.security.crypto.password.PasswordEncoder;
// import org.springframework.stereotype.Service;

// import java.util.List;

// @Service
// public class AuthService {

//     @Autowired    
//     private SystemUserRepository userRepository;
//     @Autowired
//     private PasswordEncoder passwordEncoder;
//     @Autowired
//     private JwtService jwtService;
//     @Autowired
//     private AuthenticationManager authenticationManager;

//     public AuthResponseDto register(RegisterDto dto) throws BusinessValidationException {

//         if (userRepository.existsByUsername(dto.getUsername())) {
//             throw new BusinessValidationException("Username already exists");
//         }

//         if (userRepository.existsByEmail(dto.getEmail())) {
//             throw new BusinessValidationException("Email already exists");
//         }

//         SystemUser user = SystemUser.builder()
//                 .username(dto.getUsername())
//                 .email(dto.getEmail())
//                 .passwordHash(passwordEncoder.encode(dto.getPassword()))
//                 .role(dto.getRole())
//                 .isActive(true)
//                 .build();

//         userRepository.save(user);

//         String token = jwtService.generateToken(user);

//         return AuthResponseDto.builder()
//                 .token(token)
//                 .username(user.getUsername())
//                 .role(user.getRole())
//                 .userId(user.getId())
//                 .build();
//     }

//     public AuthResponseDto authenticate(AuthRequestDto dto) throws BusinessValidationException {

//         authenticationManager.authenticate(
//                 new UsernamePasswordAuthenticationToken(
//                         dto.getUsername(),
//                         dto.getPassword()
//                 )
//         );

//         SystemUser user = userRepository.findByUsername(dto.getUsername())
//                 .orElseThrow(() ->
//                         new BusinessValidationException("Invalid username or password"));

//         String token = jwtService.generateToken(user);

//         return AuthResponseDto.builder()
//                 .token(token)
//                 .username(user.getUsername())
//                 .role(user.getRole())
//                 .userId(user.getId())
//                 .build();
//     }

//     public List<SystemUser> listAllUsers() {
//         return userRepository.findAll();
//     }

//     public UserDetails loadUserByUsername(String username) throws BusinessValidationException {

//         return userRepository.findByUsername(username)
//                 .orElseThrow(() ->
//                         new BusinessValidationException("User not found"));
//     }
// }

package com.example.demo.service;

import com.example.demo.dto.AuditLogResponseDto;
import com.example.demo.entity.AuditLog;
import com.example.demo.repository.AuditLogRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AuditService {

    private final AuditLogRepository auditLogRepository;

    public AuditService(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    @Transactional
    public void log(String username, String action, String entityName, Long entityId, String description) {
        AuditLog entry = AuditLog.builder()
                .username(username != null ? username : "system")
                .action(action)
                .entityName(entityName)
                .entityId(entityId)
                .description(description)
                .timestamp(LocalDateTime.now())
                .build();
        auditLogRepository.save(entry);
    }

    @Transactional
    public void recordAction(String username, String action, String entityName, Long entityId, String description) {
        log(username, action, entityName, entityId, description);
    }

    @Transactional(readOnly = true)
    public List<AuditLogResponseDto> getDocumentAuditTrail(Long documentId) {
        return auditLogRepository.findByEntityNameAndEntityIdOrderByTimestampDesc("Document", documentId)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<AuditLogResponseDto> getAuditTrailForDocument(Long documentId) {
        return getDocumentAuditTrail(documentId);
    }

    @Transactional(readOnly = true)
    public List<AuditLogResponseDto> getRecentActivity() {
        return auditLogRepository.findTop50ByOrderByTimestampDesc()
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<AuditLogResponseDto> getRecentPlatformActivity() {
        return getRecentActivity();
    }

    private AuditLogResponseDto mapToDto(AuditLog a) {
        return AuditLogResponseDto.builder()
                .id(a.getId())
                .username(a.getUsername())
                .action(a.getAction())
                .actionType(a.getAction())
                .entityName(a.getEntityName())
                .entityId(a.getEntityId())
                .description(a.getDescription())
                .timestamp(a.getTimestamp())
                .performedAt(a.getTimestamp())
                .build();
    }
}