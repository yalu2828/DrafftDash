package com.example.demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;

@Entity
@Table(name = "workspaces")
public class Workspace {

    @Id
    private long id;
    private String name;
    @Lob
    private String description;
    private int capacityLimit;
    @Enumerated(EnumType.STRING)
    private WorkspaceStatus status; 
    
}
