// package com.example.demo.repository;

// import java.util.List;
// import java.util.Optional;

// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.stereotype.Repository;

// import com.example.demo.entity.SystemUser;
// import com.example.demo.entity.UserRole;

// @Repository
// public interface SystemUserRepository extends JpaRepository<SystemUser,Long>{
//     Optional<SystemUser> findByUsername(String username);
//     Optional<SystemUser> findByEmail(String email);
//     List<SystemUser> findByRole(UserRole role);
//     boolean existsByUsername(String username);
//     boolean existsByEmail(String email);
//     boolean existsByUsernameOrEmail(String username,String email);
   
    
// }
package com.example.demo.repository;

import com.example.demo.entity.SystemUser;
import com.example.demo.entity.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SystemUserRepository extends JpaRepository<SystemUser, Long> {
    Optional<SystemUser> findByUsername(String username);
    Optional<SystemUser> findByEmail(String email);
    List<SystemUser> findByRole(UserRole role);
    Optional<SystemUser> findFirstByRole(UserRole role);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
    boolean existsByUsernameOrEmail(String username, String email);
}