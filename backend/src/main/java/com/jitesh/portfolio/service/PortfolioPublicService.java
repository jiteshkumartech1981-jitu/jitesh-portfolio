package com.jitesh.portfolio.service;

import com.jitesh.portfolio.dto.PortfolioOverviewResponse;
import com.jitesh.portfolio.entity.*;
import com.jitesh.portfolio.exception.ResourceNotFoundException;
import com.jitesh.portfolio.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class PortfolioPublicService {

    private final ProfileRepository profileRepository;
    private final SocialLinkRepository socialLinkRepository;
    private final SkillRepository skillRepository;
    private final ProjectRepository projectRepository;
    private final ExperienceRepository experienceRepository;
    private final AchievementRepository achievementRepository;
    private final CertificateRepository certificateRepository;
    private final ServiceOfferingRepository serviceOfferingRepository;
    private final BlogPostRepository blogPostRepository;

    public PortfolioPublicService(
            ProfileRepository profileRepository,
            SocialLinkRepository socialLinkRepository,
            SkillRepository skillRepository,
            ProjectRepository projectRepository,
            ExperienceRepository experienceRepository,
            AchievementRepository achievementRepository,
            CertificateRepository certificateRepository,
            ServiceOfferingRepository serviceOfferingRepository,
            BlogPostRepository blogPostRepository
    ) {
        this.profileRepository = profileRepository;
        this.socialLinkRepository = socialLinkRepository;
        this.skillRepository = skillRepository;
        this.projectRepository = projectRepository;
        this.experienceRepository = experienceRepository;
        this.achievementRepository = achievementRepository;
        this.certificateRepository = certificateRepository;
        this.serviceOfferingRepository = serviceOfferingRepository;
        this.blogPostRepository = blogPostRepository;
    }

    public PortfolioOverviewResponse getOverview() {
        Profile profile = profileRepository.findAll().stream().findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Portfolio profile has not been initialized."));
        return new PortfolioOverviewResponse(
                profile,
                socialLinkRepository.findByVisibleTrueOrderByDisplayOrderAscIdAsc(),
                skillRepository.findAllByOrderByDisplayOrderAscIdAsc(),
                projectRepository.findAllByOrderByDisplayOrderAscIdAsc(),
                experienceRepository.findAllByOrderByDisplayOrderAscIdAsc(),
                achievementRepository.findAllByOrderByDisplayOrderAscIdAsc(),
                certificateRepository.findAllByOrderByDisplayOrderAscIdAsc(),
                serviceOfferingRepository.findByActiveTrueOrderByDisplayOrderAscIdAsc(),
                blogPostRepository.findByPublishedTrueOrderByPublishedAtDescIdDesc()
        );
    }

    public List<Project> getProjects(Project.ProjectCategory category) {
        if (category == null) {
            return projectRepository.findAllByOrderByDisplayOrderAscIdAsc();
        }
        return projectRepository.findByCategoryOrderByDisplayOrderAscIdAsc(category);
    }

    public Project getProjectBySlug(String slug) {
        return projectRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found: " + slug));
    }

    public List<BlogPost> getPublishedPosts() {
        return blogPostRepository.findByPublishedTrueOrderByPublishedAtDescIdDesc();
    }

    public BlogPost getPublishedPostBySlug(String slug) {
        return blogPostRepository.findBySlugAndPublishedTrue(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Article not found: " + slug));
    }
}
