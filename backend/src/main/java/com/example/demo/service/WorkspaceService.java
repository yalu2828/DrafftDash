package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.dto.WorkspaceResponseDto;
import com.example.demo.repository.WorkspaceRepository;

@Service
public class WorkspaceService {

    @Autowired
    WorkspaceRepository repo;

    public List<WorkspaceResponseDto> getAllWorkspaces()
    {
        
    }
    
}
