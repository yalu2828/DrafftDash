package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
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

    @PostMapping
    public 

    @GetMapping("/document/{docId}")
    public ResponseEntity<List<AuditLogResponseDto>> getAuditTrailForDocument(@PathVariable Long docId)
    {
        List<AuditLogResponseDto> ans=ser.getAuditTrailForDocument(docId);
        return ResponseEntity.status(200).body(ans);
    }

    @GetMapping("/recent")
    public ResponseEntity<List<AuditLogResponseDto>> getRecentPlatformActivity()
    {
        List<AuditLogResponseDto> ans=ser.getRecentPlatformActivity();
        return ResponseEntity.status(200).body(ans);
    }



    

    
}
