package com.example.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entity.SystemUser;

@RestController
@RequestMapping("/api/SystemUsers")
public class AuthController {

    @GetMapping("/id")
    public String geString()
    {
        return "Hello";
    }
    
}
