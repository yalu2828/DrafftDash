// package com.example.demo.repository;

// import java.util.List;
// import java.util.Optional;

// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.stereotype.Repository;

// import com.example.demo.dto.WorkspaceResponseDto;
// import com.example.demo.entity.MemberRole;
// import com.example.demo.entity.SystemUser;
// import com.example.demo.entity.Workspace;
// import com.example.demo.entity.WorkspaceMember;

// @Repository
// public interface WorkspaceMemberRepository extends JpaRepository<WorkspaceMember,Long> {
//     Optional<WorkspaceMember> findByWorkspaceAndUser(Workspace workspace,SystemUser user);
//     boolean existsByWorkspaceAndUser(Workspace workspace,SystemUser user);
//     Long countByWorkspace(Workspace workspace);
//     List<WorkspaceMember> findByUser(SystemUser user);
//     List<WorkspaceMember> findByWorkspace(Workspace workspace);
//     List<WorkspaceMember> findByWorkspaceAndMemberRole(Workspace workspace,MemberRole memberRole);
    
// }
package com.example.demo.repository;

import com.example.demo.entity.MemberRole;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.Workspace;
import com.example.demo.entity.WorkspaceMember;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface WorkspaceMemberRepository extends JpaRepository<WorkspaceMember, Long> {
    Optional<WorkspaceMember> findByWorkspaceAndUser(Workspace workspace, SystemUser user);
    boolean existsByWorkspaceAndUser(Workspace workspace, SystemUser user);
    long countByWorkspace(Workspace workspace);
    List<WorkspaceMember> findByUser(SystemUser user);
    List<WorkspaceMember> findByWorkspace(Workspace workspace);
    List<WorkspaceMember> findByWorkspaceAndMemberRole(Workspace workspace, MemberRole memberRole);
}