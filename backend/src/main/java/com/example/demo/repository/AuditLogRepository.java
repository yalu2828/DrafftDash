// package com.example.demo.repository;

// import java.util.List;

// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.stereotype.Repository;

// import com.example.demo.dto.AuditLogResponseDto;
// import com.example.demo.entity.AuditActionType;
// import com.example.demo.entity.AuditLog;
// import com.example.demo.entity.SystemUser;

// @Repository
// public interface AuditLogRepository extends JpaRepository<AuditLog,Long> {
//     List<AuditLog> findByTargetEntityAndTargetIdOrderByPerformedAtDesc(String targetEntity,Long targetId);
//     List<AuditLog> findTop50ByOrderByPerformedAtDesc();
//     List<AuditLog> findByActor(SystemUser actor);
//     List<AuditLog> findByActionTypeOrderByPerformedAtDesc(AuditActionType actionType);
//     // List<AuditLogResponseDto> findAllById(Long docId);

    
// } 
package com.example.demo.repository;

import com.example.demo.entity.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {
    List<AuditLog> findByEntityNameAndEntityIdOrderByTimestampDesc(String entityName, Long entityId);
    List<AuditLog> findTop50ByOrderByTimestampDesc();
}