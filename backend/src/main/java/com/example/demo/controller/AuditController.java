package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.AuditLogResponseDto;
import com.example.demo.service.AuditLogService;

@RestController
@RequestMapping("/api/audit")
public class AuditController {

    @Autowired
    AuditLogService ser;

    // @PostMapping()
    @GetMapping("/document/{id}")
    public List<AuditLogResponseDto> 


    

    
}
