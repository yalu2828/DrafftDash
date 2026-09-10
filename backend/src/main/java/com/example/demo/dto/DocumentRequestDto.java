// package com.example.demo.dto;

// import jakarta.validation.constraints.NotBlank;
// import jakarta.validation.constraints.NotNull;
// import lombok.Data;

// @Data
// public class DocumentRequestDto {

//     @NotBlank(message = "Title is required")
//     private String title;

//     @NotBlank(message = "Description is required")
//     private String description;

//     @NotNull(message = "Workspace ID is required")
//     private Long workspaceId;
// }

package com.example.demo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class DocumentRequestDto {

    @NotBlank(message = "Title is required")
    private String title;

    @NotNull(message = "Workspace ID is required")
    private Long workspaceId;

    private String description;

    public DocumentRequestDto() {}

    public DocumentRequestDto(String title, Long workspaceId, String description) {
        this.title = title;
        this.workspaceId = workspaceId;
        this.description = description;
    }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public Long getWorkspaceId() { return workspaceId; }
    public void setWorkspaceId(Long workspaceId) { this.workspaceId = workspaceId; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}