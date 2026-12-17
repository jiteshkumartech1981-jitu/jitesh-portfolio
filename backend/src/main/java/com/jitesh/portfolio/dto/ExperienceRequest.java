package com.jitesh.portfolio.dto;

import com.jitesh.portfolio.entity.Experience;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record ExperienceRequest(
        @NotBlank @Size(max = 180) String title,
        @NotBlank @Size(max = 180) String organization,
        @NotNull Experience.ExperienceRoleType roleType,
        @Size(max = 40) String startDate,
        @Size(max = 40) String endDate,
        boolean current,
        @Size(max = 120) String location,
        @NotBlank @Size(max = 4000) String description,
        List<String> highlights,
        int displayOrder
) {}
