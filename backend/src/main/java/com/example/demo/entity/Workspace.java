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
    private Long id;
    private String name;
    @Lob
    private String description;
    private int capacityLimit;
    @Enumerated(EnumType.STRING)
    private WorkspaceStatus status;
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public String getDescription() {
        return description;
    }
    public void setDescription(String description) {
        this.description = description;
    }
    public int getCapacityLimit() {
        return capacityLimit;
    }
    public void setCapacityLimit(int capacityLimit) {
        this.capacityLimit = capacityLimit;
    }
    public WorkspaceStatus getStatus() {
        return status;
    }
    public void setStatus(WorkspaceStatus status) {
        this.status = status;
    }
    public Workspace() {
    }
    public Workspace(Long id, String name, String description, int capacityLimit, WorkspaceStatus status) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.capacityLimit = capacityLimit;
        this.status = status;
    } 

    
    
}
