package com.example.demo.service;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.dto.AuthResponseDto;
import com.example.demo.dto.RegisterDto;
import com.example.demo.entity.SystemUser;
import com.example.demo.exception.BusinessValidationException;
import com.example.demo.repository.SystemUserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final SystemUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthResponseDto register(RegisterDto dto) throws BusinessValidationException
    {
        if(userRepository.existsByUsername(dto.getUsername()));
        {
            throw new BusinessValidationException("Username already exists");
        }  
        
        // if(userRepository.existsByEmail(dto.getEmail()))
        // {
        //     throw new BusinessValidationException("Email already exists");
        // }

        SystemUser user=new
    }



    
    
}
