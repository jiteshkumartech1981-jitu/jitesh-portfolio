package com.jitesh.portfolio.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ProjectImageRequest(
        @NotBlank @Size(max = 500) String imageUrl,
        @Size(max = 255) String caption,
        int displayOrder
) {}
