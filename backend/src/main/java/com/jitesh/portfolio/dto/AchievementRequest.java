package com.jitesh.portfolio.dto;

import com.jitesh.portfolio.entity.Achievement;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record AchievementRequest(
        @NotBlank @Size(max = 200) String title,
        @NotNull Achievement.AchievementCategory category,
        @NotBlank @Size(max = 180) String issuer,
        @Size(max = 60) String achievedDate,
        @NotBlank @Size(max = 3000) String description,
        @Size(max = 80) String badgeLabel,
        int displayOrder
) {}
