package com.jitesh.portfolio.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "certificates")
public class Certificate {

    public enum CertificateAssetType {
        IMAGE,
        PDF
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(name = "issuing_organization", nullable = false, length = 180)
    private String issuingOrganization;

    @Column(name = "issue_date", length = 60)
    private String issueDate;

    @Column(name = "credential_id", length = 120)
    private String credentialId;

    @Column(name = "verification_url", length = 500)
    private String verificationUrl;

    @Column(name = "asset_url", length = 500)
    private String assetUrl;

    @Enumerated(EnumType.STRING)
    @Column(name = "asset_type", nullable = false, length = 20)
    private CertificateAssetType assetType = CertificateAssetType.IMAGE;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "display_order", nullable = false)
    private int displayOrder;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getIssuingOrganization() { return issuingOrganization; }
    public void setIssuingOrganization(String issuingOrganization) { this.issuingOrganization = issuingOrganization; }
    public String getIssueDate() { return issueDate; }
    public void setIssueDate(String issueDate) { this.issueDate = issueDate; }
    public String getCredentialId() { return credentialId; }
    public void setCredentialId(String credentialId) { this.credentialId = credentialId; }
    public String getVerificationUrl() { return verificationUrl; }
    public void setVerificationUrl(String verificationUrl) { this.verificationUrl = verificationUrl; }
    public String getAssetUrl() { return assetUrl; }
    public void setAssetUrl(String assetUrl) { this.assetUrl = assetUrl; }
    public CertificateAssetType getAssetType() { return assetType; }
    public void setAssetType(CertificateAssetType assetType) { this.assetType = assetType; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public int getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(int displayOrder) { this.displayOrder = displayOrder; }
}
