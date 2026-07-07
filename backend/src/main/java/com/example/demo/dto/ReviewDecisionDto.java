package com.example.demo.dto;

import com.example.demo.entity.ReviewDecision;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReviewDecisionDto {

    private ReviewDecision decision;
    
}
