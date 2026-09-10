// package com.example.demo.controller;

// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.web.bind.annotation.GetMapping;
// import org.springframework.web.bind.annotation.PostMapping;
// import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.RestController;

// import com.example.demo.dto.AuthRequestDto;
// import com.example.demo.dto.AuthResponseDto;
// import com.example.demo.dto.RegisterDto;
// import com.example.demo.entity.SystemUser;
// import com.example.demo.exception.BusinessValidationException;
// import com.example.demo.service.AuthService;

// import jakarta.validation.Valid;
// import lombok.RequiredArgsConstructor;

// @RestController
// @RequestMapping("/api/auth")
// public class AuthController {

//     @Autowired
//     private AuthService authService;

//     @PostMapping("/register")
//     public ResponseEntity<AuthResponseDto> register(@Valid @RequestBody RegisterDto dto) throws BusinessValidationException
//     {
//         AuthResponseDto response=authService.register(dto);
//         return ResponseEntity.status(HttpStatus.CREATED).body(response);
//     }

//     @PostMapping("/login")
//     public ResponseEntity<AuthResponseDto> login(@Valid @RequestBody AuthRequestDto dto) throws BusinessValidationException
//     {
//         return ResponseEntity.ok(authService.authenticate(dto));
//     }

//     @GetMapping("/users")
//     @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
//     public ResponseEntity<List<SystemUser>> getAllUsers()
//     {
//         return ResponseEntity.ok(authService.listAllUsers());
//     }


    
// }


package com.example.demo.controller;

import com.example.demo.dto.AuthRequestDto;
import com.example.demo.dto.AuthResponseDto;
import com.example.demo.dto.RegisterDto;
import com.example.demo.entity.SystemUser;
import com.example.demo.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponseDto> register(@Valid @RequestBody RegisterDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.register(dto));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponseDto> login(@Valid @RequestBody AuthRequestDto dto) {
        return ResponseEntity.ok(authService.authenticate(dto));
    }

    @GetMapping("/users")
    @PreAuthorize("hasAuthority('PROJECT_DIRECTOR')")
    public ResponseEntity<List<SystemUser>> getAllUsers() {
        return ResponseEntity.ok(authService.listAllUsers());
    }
}