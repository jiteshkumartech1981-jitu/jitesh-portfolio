package com.jitesh.portfolio.entity;

import com.jitesh.portfolio.converter.StringListJsonConverter;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "projects")
public class Project {

    public enum ProjectCategory {
        FULL_STACK,
        FRONTEND,
        BACKEND,
        JAVA,
        IOT,
        OTHER
    }

    public enum TeamType {
        TEAM,
        INDIVIDUAL
    }

    public enum DevelopmentStatus {
        IN_PROGRESS,
        COMPLETED,
        PROTOTYPE,
        MAINTAINED
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 140)
    private String slug;

    @Column(nullable = false, length = 180)
    private String title;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    private ProjectCategory category;

    @Column(name = "short_description", nullable = false, columnDefinition = "TEXT")
    private String shortDescription;

    @Column(name = "problem_statement", nullable = false, columnDefinition = "TEXT")
    private String problemStatement;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String solution;

    @Convert(converter = StringListJsonConverter.class)
    @Column(name = "features_json", nullable = false, columnDefinition = "TEXT")
    private List<String> features = new ArrayList<>();

    @Convert(converter = StringListJsonConverter.class)
    @Column(name = "tech_stack_json", nullable = false, columnDefinition = "TEXT")
    private List<String> techStack = new ArrayList<>();

    @Column(name = "personal_contribution", nullable = false, columnDefinition = "TEXT")
    private String personalContribution;

    @Column(name = "hardware_details", columnDefinition = "TEXT")
    private String hardwareDetails;

    @Column(name = "software_details", columnDefinition = "TEXT")
    private String softwareDetails;

    @Enumerated(EnumType.STRING)
    @Column(name = "team_type", nullable = false, length = 30)
    private TeamType teamType = TeamType.INDIVIDUAL;

    @Enumerated(EnumType.STRING)
    @Column(name = "development_status", nullable = false, length = 30)
    private DevelopmentStatus developmentStatus = DevelopmentStatus.COMPLETED;

    @Column(name = "github_url", length = 500)
    private String githubUrl;

    @Column(name = "live_demo_url", length = 500)
    private String liveDemoUrl;

    @Column(name = "thumbnail_url", length = 500)
    private String thumbnailUrl;

    @Convert(converter = StringListJsonConverter.class)
    @Column(name = "key_learnings_json", nullable = false, columnDefinition = "TEXT")
    private List<String> keyLearnings = new ArrayList<>();

    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @OrderBy("displayOrder ASC, id ASC")
    private List<ProjectImage> images = new ArrayList<>();

    @Column(nullable = false)
    private boolean featured;

    @Column(name = "display_order", nullable = false)
    private int displayOrder;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        this.createdAt = now;
        this.updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        this.updatedAt = Instant.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public ProjectCategory getCategory() { return category; }
    public void setCategory(ProjectCategory category) { this.category = category; }
    public String getShortDescription() { return shortDescription; }
    public void setShortDescription(String shortDescription) { this.shortDescription = shortDescription; }
    public String getProblemStatement() { return problemStatement; }
    public void setProblemStatement(String problemStatement) { this.problemStatement = problemStatement; }
    public String getSolution() { return solution; }
    public void setSolution(String solution) { this.solution = solution; }
    public List<String> getFeatures() { return features; }
    public void setFeatures(List<String> features) { this.features = features != null ? features : new ArrayList<>(); }
    public List<String> getTechStack() { return techStack; }
    public void setTechStack(List<String> techStack) { this.techStack = techStack != null ? techStack : new ArrayList<>(); }
    public String getPersonalContribution() { return personalContribution; }
    public void setPersonalContribution(String personalContribution) { this.personalContribution = personalContribution; }
    public String getHardwareDetails() { return hardwareDetails; }
    public void setHardwareDetails(String hardwareDetails) { this.hardwareDetails = hardwareDetails; }
    public String getSoftwareDetails() { return softwareDetails; }
    public void setSoftwareDetails(String softwareDetails) { this.softwareDetails = softwareDetails; }
    public TeamType getTeamType() { return teamType; }
    public void setTeamType(TeamType teamType) { this.teamType = teamType; }
    public DevelopmentStatus getDevelopmentStatus() { return developmentStatus; }
    public void setDevelopmentStatus(DevelopmentStatus developmentStatus) { this.developmentStatus = developmentStatus; }
    public String getGithubUrl() { return githubUrl; }
    public void setGithubUrl(String githubUrl) { this.githubUrl = githubUrl; }
    public String getLiveDemoUrl() { return liveDemoUrl; }
    public void setLiveDemoUrl(String liveDemoUrl) { this.liveDemoUrl = liveDemoUrl; }
    public String getThumbnailUrl() { return thumbnailUrl; }
    public void setThumbnailUrl(String thumbnailUrl) { this.thumbnailUrl = thumbnailUrl; }
    public List<String> getKeyLearnings() { return keyLearnings; }
    public void setKeyLearnings(List<String> keyLearnings) { this.keyLearnings = keyLearnings != null ? keyLearnings : new ArrayList<>(); }
    public List<ProjectImage> getImages() { return images; }
    public void setImages(List<ProjectImage> images) { this.images = images != null ? images : new ArrayList<>(); }
    public boolean isFeatured() { return featured; }
    public void setFeatured(boolean featured) { this.featured = featured; }
    public int getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(int displayOrder) { this.displayOrder = displayOrder; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
}
