package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.VersionResponseDto;
import com.example.demo.service.VersionService;

@RestController
@RequestMapping
public class VersionController {

    @Autowired
    VersionService ser;

    @PostMapping()
    public ResponseEntity<VersionResponseDto> saveDraftVersion
    
}
