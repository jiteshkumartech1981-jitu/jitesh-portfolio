package com.jitesh.portfolio.dto;

import com.jitesh.portfolio.entity.Project;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record ProjectRequest(
        @Size(max = 140) String slug,
        @NotBlank @Size(max = 180) String title,
        @NotNull Project.ProjectCategory category,
        @NotBlank @Size(max = 1500) String shortDescription,
        @NotBlank @Size(max = 4000) String problemStatement,
        @NotBlank @Size(max = 4000) String solution,
        List<String> features,
        List<String> techStack,
        @NotBlank @Size(max = 4000) String personalContribution,
        @Size(max = 3000) String hardwareDetails,
        @Size(max = 3000) String softwareDetails,
        @NotNull Project.TeamType teamType,
        @NotNull Project.DevelopmentStatus developmentStatus,
        @Size(max = 500) String githubUrl,
        @Size(max = 500) String liveDemoUrl,
        @Size(max = 500) String thumbnailUrl,
        List<String> keyLearnings,
        boolean featured,
        int displayOrder
) {}
