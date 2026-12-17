package com.jitesh.portfolio.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;

public record ServiceRequest(
        @NotBlank @Size(max = 160) String title,
        @NotBlank @Size(max = 80) String category,
        @NotBlank @Size(max = 3000) String description,
        List<String> deliverables,
        List<String> technologies,
        @NotBlank @Size(max = 100) String pricingDisplay,
        @NotBlank @Size(max = 80) String inquiryCtaLabel,
        boolean active,
        int displayOrder
) {}
