// package com.example.demo.dto;

// import jakarta.validation.constraints.NotNull;
// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.NoArgsConstructor;

// @Data
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// public class VersionRequestDto {
//     @NotNull
//     private Long documentId;
//     @NotNull
//     private String contentDelta;
//     private String commitMessage;
    
// }
    
package com.example.demo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class VersionRequestDto {

    @NotNull(message = "Document ID is required")
    private Long documentId;

    @NotBlank(message = "Content is required")
    private String contentDelta;

    private String commitMessage;

    public VersionRequestDto() {}

    public VersionRequestDto(Long documentId, String contentDelta, String commitMessage) {
        this.documentId = documentId;
        this.contentDelta = contentDelta;
        this.commitMessage = commitMessage;
    }

    public Long getDocumentId() { return documentId; }
    public void setDocumentId(Long documentId) { this.documentId = documentId; }

    public String getContentDelta() { return contentDelta; }
    public void setContentDelta(String contentDelta) { this.contentDelta = contentDelta; }

    public String getContent() { return contentDelta; }
    public void setContent(String content) { this.contentDelta = content; }

    public String getCommitMessage() { return commitMessage; }
    public void setCommitMessage(String commitMessage) { this.commitMessage = commitMessage; }
}