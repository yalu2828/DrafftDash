// package com.example.demo.dto;

// import jakarta.validation.constraints.Max;
// import jakarta.validation.constraints.Min;
// import jakarta.validation.constraints.NotBlank;
// import lombok.AllArgsConstructor;
// import lombok.Builder;
// import lombok.Data;
// import lombok.Getter;
// import lombok.NoArgsConstructor;
// import lombok.Setter;

// @Data
// @AllArgsConstructor
// @NoArgsConstructor
// @Builder
// // @Getter
// // @Setter
// public class WorkspaceRequestDto {
//     @NotBlank
//     private String name;
//     private String description;
//     @Min(1)
//     @Max(100)
//     private int capacityLimit;
    
// }
package com.example.demo.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public class WorkspaceRequestDto {

    @NotBlank(message = "Workspace name is required")
    private String name;

    private String description;

    @Min(value = 1, message = "Capacity limit must be at least 1")
    @Max(value = 100, message = "Capacity limit cannot exceed 100")
    private int capacityLimit = 10;

    public WorkspaceRequestDto() {}

    public WorkspaceRequestDto(String name, String description, int capacityLimit) {
        this.name = name;
        this.description = description;
        this.capacityLimit = capacityLimit;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public int getCapacityLimit() { return capacityLimit; }
    public void setCapacityLimit(int capacityLimit) { this.capacityLimit = capacityLimit; }
}