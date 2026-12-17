package com.jitesh.portfolio.dto;

import com.jitesh.portfolio.entity.Certificate;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CertificateRequest(
        @NotBlank @Size(max = 200) String title,
        @NotBlank @Size(max = 180) String issuingOrganization,
        @Size(max = 60) String issueDate,
        @Size(max = 120) String credentialId,
        @Size(max = 500) String verificationUrl,
        @Size(max = 500) String assetUrl,
        @NotNull Certificate.CertificateAssetType assetType,
        @Size(max = 2000) String description,
        int displayOrder
) {}
