package com.jitesh.portfolio.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;

public record ProfileUpdateRequest(
        @NotBlank @Size(max = 120) String fullName,
        @NotBlank @Size(max = 200) String headline,
        @NotBlank @Size(max = 2000) String shortIntro,
        @NotBlank @Size(max = 5000) String biography,
        @NotBlank @Size(max = 200) String educationDegree,
        @NotBlank @Size(max = 255) String educationInstitution,
        @Size(max = 100) String educationPeriod,
        List<String> careerInterests,
        @NotBlank @Size(max = 5000) String developerJourney,
        @NotBlank @Size(max = 5000) String learningGoals,
        @NotBlank @Size(max = 5000) String problemSolvingApproach,
        @NotBlank @Size(max = 2000) String currentlyWorkingOn,
        @Email(message = "Invalid email format") @Size(max = 160) String email,
        @Size(max = 40) String phone,
        @Size(max = 120) String location,
        @Size(max = 500) String profileImageUrl,
        @Size(max = 500) String resumeUrl,
        boolean availableForFreelance,
        @NotBlank @Size(max = 160) String availabilityLabel
) {}
