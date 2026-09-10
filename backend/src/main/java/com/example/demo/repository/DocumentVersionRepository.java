// package com.example.demo.repository;

// import java.util.List;
// import java.util.Optional;

// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.data.jpa.repository.Query;
// import org.springframework.data.repository.query.Param;
// import org.springframework.stereotype.Repository;

// import com.example.demo.entity.Document;
// import com.example.demo.entity.DocumentVersion;
// import com.example.demo.entity.SystemUser;

// @Repository
// public interface DocumentVersionRepository extends JpaRepository<DocumentVersion,Long>{
//     List<DocumentVersion> findByDocumentOrderByVersionNumberDesc(Document document);
//     Optional<DocumentVersion> findTopByDocumentOrderByVersionNumberDesc(Document document);
//     int countByDocument(Document document);
//     List<DocumentVersion> findByAuthor(SystemUser author);
//     @Query("SELECT v FROM DocumentVersion v WHERE v.document.id=:docId AND (v.versionNumber=:v1 OR v.versionNumber=:v2)")
//     List<DocumentVersion> findTwoVersions(@Param("docId") Long docId,@Param("v1") int v1, @Param("v2") int v2);
//     // Optional<DocumentVersion> findTopByDocumentOrderByVersionNumberDesc(Document document);
    
// } 
package com.example.demo.repository;

import com.example.demo.entity.Document;
import com.example.demo.entity.DocumentVersion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DocumentVersionRepository extends JpaRepository<DocumentVersion, Long> {
    List<DocumentVersion> findByDocumentIdOrderByVersionNumberDesc(Long documentId);
    Optional<DocumentVersion> findByDocumentIdAndVersionNumber(Long documentId, Integer versionNumber);
    Optional<DocumentVersion> findTopByDocumentOrderByVersionNumberDesc(Document document);
    List<DocumentVersion> findByDocumentOrderByVersionNumberDesc(Document document);

    @Query("SELECT v FROM DocumentVersion v WHERE v.document.id = :docId AND v.versionNumber IN (:v1, :v2)")
    List<DocumentVersion> findTwoVersions(@Param("docId") Long docId, @Param("v1") Integer v1, @Param("v2") Integer v2);
    int countByDocument(Document document);
}