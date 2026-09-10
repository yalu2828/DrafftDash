// package com.example.demo.repository;

// import java.util.List;

// import org.hibernate.boot.registry.classloading.spi.ClassLoaderService.Work;
// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.data.jpa.repository.Query;
// import org.springframework.stereotype.Repository;

// import com.example.demo.dto.WorkspaceResponseDto;
// import com.example.demo.entity.SystemUser;
// import com.example.demo.entity.Workspace;
// import com.example.demo.entity.WorkspaceStatus;

// @Repository
// public interface WorkspaceRepository extends JpaRepository<Workspace,Long>{
//     List<Workspace> findByOwner(SystemUser owner);
//     List<Workspace> findByStatus(WorkspaceStatus status);
//     @Query("SELECT w FROM Workspace w WHERE w.status='ACTIVE'")
//     List<Workspace> findAllActive();
//     List<Workspace> findByOwnerUsername(String username);
    
// }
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
    @Query("SELECT w FROM Workspace w WHERE w.status = com.example.demo.entity.WorkspaceStatus.ACTIVE")
    List<Workspace> findAllActive();
}