// // package com.example.demo.controller;

// // import java.util.List;

// // import org.springframework.beans.factory.annotation.Autowired;
// // import org.springframework.http.ResponseEntity;
// // import org.springframework.security.access.prepost.PreAuthorize;
// // import org.springframework.web.bind.annotation.*;

// // import com.example.demo.dto.AuditLogResponseDto;
// // import com.example.demo.entity.AuditActionType;
// // import com.example.demo.exception.ResourceNotFoundException;
// // import com.example.demo.service.AuditLogService;

// // @RestController
// // @RequestMapping("/api/audit")
// // public class AuditController {

// //     @Autowired
// //     private AuditLogService ser;

// //     // =========================================================
// //     // Record Audit Action
// //     // Roles: Content Creator, Reviewer, Director
// //     // (Guests cannot create audit logs.)
// //     // =========================================================
// //     @PostMapping
// //     @PreAuthorize("hasAnyRole('CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
// //     public ResponseEntity<String> recordAction(
// //             @RequestParam Long actorId,
// //             @RequestParam AuditActionType actionType,
// //             @RequestParam String targetEntity,
// //             @RequestParam Long targetId,
// //             @RequestParam String description)
// //             throws ResourceNotFoundException {

// //         ser.recordAction(
// //                 actorId,
// //                 actionType,
// //                 targetEntity,
// //                 targetId,
// //                 description);

// //         return ResponseEntity.status(201)
// //                 .body("Audit log recorded successfully");
// //     }

// //     // =========================================================
// //     // View Audit Trail for a Document
// //     // Roles: Guest, Creator, Reviewer, Director
// //     // =========================================================
// //     @GetMapping("/document/{docId}")
// //     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
// //     public ResponseEntity<List<AuditLogResponseDto>> getAuditTrailForDocument(
// //             @PathVariable Long docId) {

// //         List<AuditLogResponseDto> logs =
// //                 ser.getAuditTrailForDocument(docId);

// //         return ResponseEntity.ok(logs);
// //     }

// //     // =========================================================
// //     // View Recent Platform Activity
// //     // Roles: Guest, Creator, Reviewer, Director
// //     // =========================================================
// //     @GetMapping("/recent")
// //     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
// //     public ResponseEntity<List<AuditLogResponseDto>> getRecentPlatformActivity() {

// //         List<AuditLogResponseDto> logs =
// //                 ser.getRecentPlatformActivity();

// //         return ResponseEntity.ok(logs);
// //     }
// // }

// package com.example.demo.controller;

// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.web.bind.annotation.*;

// import com.example.demo.dto.AuditLogResponseDto;
// import com.example.demo.entity.AuditActionType;
// import com.example.demo.exception.ResourceNotFoundException;
// import com.example.demo.service.AuditLogService;

// @RestController
// @RequestMapping("/api/audit")
// public class AuditController {

//     @Autowired
//     private AuditLogService ser;

//     // =========================================================
//     // RECORD AUDIT ACTION
//     // Content Creator + Reviewer + Director
//     // =========================================================
//     @PostMapping
//     @PreAuthorize("hasAnyRole('CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
//     public ResponseEntity<String> recordAction(
//             @RequestParam Long actorId,
//             @RequestParam AuditActionType actionType,
//             @RequestParam String targetEntity,
//             @RequestParam Long targetId,
//             @RequestParam String description)
//             throws ResourceNotFoundException {

//         ser.recordAction(
//                 actorId,
//                 actionType,
//                 targetEntity,
//                 targetId,
//                 description);

//         return ResponseEntity.status(201)
//                 .body("Audit log recorded successfully");
//     }

//     // =========================================================
//     // DOCUMENT AUDIT HISTORY
//     // Guest + Creator + Reviewer + Director
//     // =========================================================
//     @GetMapping("/document/{docId}")
//     @PreAuthorize("hasAnyRole('GUEST_OBSERVER','CONTENT_CREATOR','QUALITY_REVIEWER','PROJECT_DIRECTOR')")
//     public ResponseEntity<List<AuditLogResponseDto>> getAuditTrailForDocument(
//             @PathVariable Long docId) {

//         return ResponseEntity.ok(
//                 ser.getAuditTrailForDocument(docId));
//     }

//     // =========================================================
//     // RECENT PLATFORM ACTIVITY
//     // PROJECT DIRECTOR ONLY
//     // =========================================================
//     @GetMapping("/recent")
//     @PreAuthorize("hasRole('PROJECT_DIRECTOR')")
//     public ResponseEntity<List<AuditLogResponseDto>> getRecentPlatformActivity() {

//         return ResponseEntity.ok(
//                 ser.getRecentPlatformActivity());
//     }
// }