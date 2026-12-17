package com.jitesh.portfolio.dto;

import com.jitesh.portfolio.entity.Skill;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record SkillRequest(
        @NotBlank @Size(max = 100) String name,
        @NotNull Skill.SkillCategory category,
        @NotNull Skill.ProficiencyLevel proficiency,
        @Size(max = 200) String notes,
        int displayOrder
) {}
