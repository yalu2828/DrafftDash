// package com.example.demo.exception;

// import java.nio.file.AccessDeniedException;
// import java.time.LocalDateTime;
// import java.util.HashMap;
// import java.util.Map;
// import java.util.stream.Collectors;

// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.authentication.BadCredentialsException;
// import org.springframework.web.bind.MethodArgumentNotValidException;
// import org.springframework.web.bind.annotation.ExceptionHandler;
// import org.springframework.web.bind.annotation.RestControllerAdvice;

// @RestControllerAdvice
// public class GlobalExceptionHandler {
//     @ExceptionHandler(MethodArgumentNotValidException.class)
//     public ResponseEntity<Map<String,Object>> printmsg(MethodArgumentNotValidException msg)
//     {
//         String message=msg.getBindingResult().getFieldErrors().stream().map(error->error.getField()+": "+error.getDefaultMessage()).collect(Collectors.joining("; "));
//         Map<String,Object> response=new HashMap<>();
//         response.put("timestamp", LocalDateTime.now());
//         response.put("status", HttpStatus.BAD_REQUEST.value());
//         response.put("error", HttpStatus.BAD_REQUEST.getReasonPhrase());
//         response.put("message", message);
//         return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
//     }

//     @ExceptionHandler(BadCredentialsException.class)
//     public ResponseEntity<Map<String,Object>> printmsg(BadCredentialsException msg)
//     {
//         // String message=msg.getBindingResult().getFieldErrors().stream().map(error->error.getField()+": "+error.getDefaultMessage()).collect(Collectors.joining("; "));
//         Map<String,Object> response=new HashMap<>();
//         response.put("timestamp", LocalDateTime.now());
//         response.put("status", HttpStatus.UNAUTHORIZED.value());
//         response.put("error", HttpStatus.UNAUTHORIZED.getReasonPhrase());
//         response.put("message", msg.getMessage());
//         return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
//     }

//     @ExceptionHandler(AccessDeniedException.class)
//     public ResponseEntity<Map<String,Object>> printmsg(AccessDeniedException msg)
//     {
//         // String message=msg.getBindingResult().getFieldErrors().stream().map(error->error.getField()+": "+error.getDefaultMessage()).collect(Collectors.joining("; "));
//         Map<String,Object> response=new HashMap<>();
//         response.put("timestamp", LocalDateTime.now());
//         response.put("status", HttpStatus.FORBIDDEN.value());
//         response.put("error", HttpStatus.FORBIDDEN.getReasonPhrase());
//         response.put("message", msg.getMessage());
//         return ResponseEntity.status(HttpStatus.FORBIDDEN).body(response);
//     }

//     @ExceptionHandler(Exception.class)
//     public ResponseEntity<Map<String,Object>> printmsg(Exception msg)
//     {
//         // String message=msg.getBindingResult().getFieldErrors().stream().map(error->error.getField()+": "+error.getDefaultMessage()).collect(Collectors.joining("; "));
//         Map<String,Object> response=new HashMap<>();
//         response.put("timestamp", LocalDateTime.now());
//         response.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
//         response.put("error", HttpStatus.INTERNAL_SERVER_ERROR.getReasonPhrase());
//         response.put("message", msg.getMessage());
//         return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
//     }

//     @ExceptionHandler(ResourceNotFoundException.class)
//     public ResponseEntity<Map<String,Object>> printmsg(ResourceNotFoundException msg)
//     {
//         // String message=msg.getBindingResult().getFieldErrors().stream().map(error->error.getField()+": "+error.getDefaultMessage()).collect(Collectors.joining("; "));
//         Map<String,Object> response=new HashMap<>();
//         response.put("timestamp", LocalDateTime.now());
//         response.put("status", HttpStatus.NOT_FOUND.value());
//         response.put("error", HttpStatus.NOT_FOUND.getReasonPhrase());
//         response.put("message", msg.getMessage());
//         return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
//     }

//     @ExceptionHandler(BusinessValidationException.class)
//     public ResponseEntity<Map<String,Object>> printmsg(BusinessValidationException msg)
//     {
//         // String message=msg.getBindingResult().getFieldErrors().stream().map(error->error.getField()+": "+error.getDefaultMessage()).collect(Collectors.joining("; "));
//         Map<String,Object> response=new HashMap<>();
//         response.put("timestamp", LocalDateTime.now());
//         response.put("status", HttpStatus.UNPROCESSABLE_ENTITY.value());
//         response.put("error", HttpStatus.UNPROCESSABLE_ENTITY.getReasonPhrase());
//         response.put("message", msg.getMessage());
//         return ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(response);
//     }


    
    

// }

package com.example.demo.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleNotFound(ResourceNotFoundException ex) {
        Map<String, Object> body = new HashMap<>();
        body.put("timestamp", LocalDateTime.now());
        body.put("status", HttpStatus.NOT_FOUND.value());
        body.put("error", "Not Found");
        body.put("message", ex.getMessage());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(body);
    }

    @ExceptionHandler(BadRequestException.class)
    public ResponseEntity<Map<String, Object>> handleBadRequest(BadRequestException ex) {
        Map<String, Object> body = new HashMap<>();
        body.put("timestamp", LocalDateTime.now());
        body.put("status", HttpStatus.BAD_REQUEST.value());
        body.put("error", "Bad Request");
        body.put("message", ex.getMessage());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(body);
    }

    @ExceptionHandler(UnauthorizedException.class)
    public ResponseEntity<Map<String, Object>> handleUnauthorized(UnauthorizedException ex) {
        Map<String, Object> body = new HashMap<>();
        body.put("timestamp", LocalDateTime.now());
        body.put("status", HttpStatus.UNAUTHORIZED.value());
        body.put("error", "Unauthorized");
        body.put("message", ex.getMessage());
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(body);
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<Map<String, Object>> handleAccessDenied(AccessDeniedException ex) {
        Map<String, Object> body = new HashMap<>();
        body.put("timestamp", LocalDateTime.now());
        body.put("status", HttpStatus.FORBIDDEN.value());
        body.put("error", "Forbidden");
        body.put("message", "Access denied: Insufficient role permissions.");
        return ResponseEntity.status(HttpStatus.FORBIDDEN).body(body);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, Object> body = new HashMap<>();
        body.put("timestamp", LocalDateTime.now());
        body.put("status", HttpStatus.BAD_REQUEST.value());
        body.put("error", "Validation Failed");
        String firstError = ex.getBindingResult().getFieldErrors().stream()
                .map(err -> err.getField() + ": " + err.getDefaultMessage())
                .findFirst()
                .orElse("Validation failed");
        body.put("message", firstError);
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(body);
    }

    @ExceptionHandler(BusinessValidationException.class)
    public ResponseEntity<Map<String, Object>> handleBusinessValidation(BusinessValidationException ex) {
        Map<String, Object> body = new HashMap<>();
        body.put("timestamp", LocalDateTime.now());
        body.put("status", HttpStatus.UNPROCESSABLE_ENTITY.value());
        body.put("error", "Unprocessable Entity");
        body.put("message", ex.getMessage());
        return ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(body);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleGeneral(Exception ex) {
        Map<String, Object> body = new HashMap<>();
        body.put("timestamp", LocalDateTime.now());
        body.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
        body.put("error", "Internal Server Error");
        body.put("message", ex.getMessage());
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(body);
    }
}