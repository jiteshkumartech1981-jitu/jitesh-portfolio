package com.jitesh.portfolio.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record SocialLinkRequest(
        @NotBlank @Size(max = 60) String platform,
        @NotBlank @Size(max = 100) String label,
        @Size(max = 500) String url,
        @NotBlank @Size(max = 40) String iconKey,
        int displayOrder,
        boolean visible
) {}
