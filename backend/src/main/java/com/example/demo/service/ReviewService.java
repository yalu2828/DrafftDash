package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.repository.DocumentRepository;
import com.example.demo.repository.ReviewCycleRepository;
import com.example.demo.repository.SystemUserRepository;

@Service
public class ReviewService {

    @Autowired
    ReviewCycleRepository reviewCycleRepository;

    @Autowired
    SystemUserRepository systemUserRepository;

    @Autowired 
    DocumentRepository documentRepository;

    
    
}
