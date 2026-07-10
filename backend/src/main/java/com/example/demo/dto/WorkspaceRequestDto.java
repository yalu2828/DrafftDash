package com.example.demo.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
// @Getter
// @Setter
public class WorkspaceRequestDto {
    @NotBlank
    private String name;
    private String description;
    @Min(1)
    @Max(100)
    private int capacityLimit;
    
}
