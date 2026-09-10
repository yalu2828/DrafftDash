package com.example.demo.repository;

import com.example.demo.entity.SystemUser;
import com.example.demo.entity.Workspace;
import com.example.demo.entity.WorkspaceStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WorkspaceRepository extends JpaRepository<Workspace, Long> {
    List<Workspace> findByOwner(SystemUser owner);
    List<Workspace> findByStatus(WorkspaceStatus status);

    @Query("SELECT w FROM Workspace w WHERE w.status = 'ACTIVE'")
    List<Workspace> findAllActive();
}