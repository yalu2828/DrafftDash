package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.service.DocumentService;

@RestController
@RequestMapping
public class DocumentController {

    @Autowired
    DocumentService ser;

    
    
}
