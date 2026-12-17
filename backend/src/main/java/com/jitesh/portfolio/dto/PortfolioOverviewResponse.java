package com.jitesh.portfolio.dto;

import com.jitesh.portfolio.entity.*;
import java.util.List;

public record PortfolioOverviewResponse(
        Profile profile,
        List<SocialLink> socialLinks,
        List<Skill> skills,
        List<Project> projects,
        List<Experience> experiences,
        List<Achievement> achievements,
        List<Certificate> certificates,
        List<ServiceOffering> services,
        List<BlogPost> recentPosts
) {}
