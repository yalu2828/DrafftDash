package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.dto.WorkspaceResponseDto;
import com.example.demo.entity.Workspace;
import com.example.demo.repository.WorkspaceRepository;

@Service
public class WorkspaceService {

    @Autowired
    WorkspaceRepository repo;

    public List<Workspace> getAllWorkspaces()
    {
        return repo.findAll();
    }

    public List<WorkspaceResponseDto> getMyWorkspaces(String username)
    {
        return repo.fin
    }
    
}
