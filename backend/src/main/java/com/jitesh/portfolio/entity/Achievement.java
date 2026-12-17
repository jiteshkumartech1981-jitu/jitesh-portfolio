package com.jitesh.portfolio.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "achievements")
public class Achievement {

    public enum AchievementCategory {
        COMPETITION,
        HACKATHON,
        TECHNICAL_EVENT,
        WORKSHOP,
        OTHER
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    private AchievementCategory category;

    @Column(nullable = false, length = 180)
    private String issuer;

    @Column(name = "achieved_date", length = 60)
    private String achievedDate;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "badge_label", length = 80)
    private String badgeLabel;

    @Column(name = "display_order", nullable = false)
    private int displayOrder;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public AchievementCategory getCategory() { return category; }
    public void setCategory(AchievementCategory category) { this.category = category; }
    public String getIssuer() { return issuer; }
    public void setIssuer(String issuer) { this.issuer = issuer; }
    public String getAchievedDate() { return achievedDate; }
    public void setAchievedDate(String achievedDate) { this.achievedDate = achievedDate; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getBadgeLabel() { return badgeLabel; }
    public void setBadgeLabel(String badgeLabel) { this.badgeLabel = badgeLabel; }
    public int getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(int displayOrder) { this.displayOrder = displayOrder; }
}
