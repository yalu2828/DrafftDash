package com.example.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VersionCompareDto {
    private VersionRequestDto versionA;
    private VersionRequestDto versionB;
    private int wordCountA;
    private int wordCountB;
    private int wordCountDelta;
    private double changePercentage;
    
}
    