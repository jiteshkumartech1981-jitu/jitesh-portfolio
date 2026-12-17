package com.jitesh.portfolio.service;

import com.jitesh.portfolio.dto.*;
import com.jitesh.portfolio.entity.*;
import com.jitesh.portfolio.exception.BadRequestException;
import com.jitesh.portfolio.exception.ResourceNotFoundException;
import com.jitesh.portfolio.repository.*;
import com.jitesh.portfolio.util.SlugUtil;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@Transactional
public class AdminContentService {

    private final ProfileRepository profileRepository;
    private final SocialLinkRepository socialLinkRepository;
    private final SkillRepository skillRepository;
    private final ProjectRepository projectRepository;
    private final ExperienceRepository experienceRepository;
    private final AchievementRepository achievementRepository;
    private final CertificateRepository certificateRepository;
    private final ServiceOfferingRepository serviceOfferingRepository;
    private final BlogPostRepository blogPostRepository;
    private final ContactMessageRepository contactMessageRepository;

    public AdminContentService(
            ProfileRepository profileRepository,
            SocialLinkRepository socialLinkRepository,
            SkillRepository skillRepository,
            ProjectRepository projectRepository,
            ExperienceRepository experienceRepository,
            AchievementRepository achievementRepository,
            CertificateRepository certificateRepository,
            ServiceOfferingRepository serviceOfferingRepository,
            BlogPostRepository blogPostRepository,
            ContactMessageRepository contactMessageRepository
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
        this.contactMessageRepository = contactMessageRepository;
    }

    // --- Profile ---
    public Profile updateProfile(ProfileUpdateRequest req) {
        Profile profile = profileRepository.findAll().stream().findFirst()
                .orElseGet(Profile::new);
        profile.setFullName(req.fullName().trim());
        profile.setHeadline(req.headline().trim());
        profile.setShortIntro(req.shortIntro().trim());
        profile.setBiography(req.biography().trim());
        profile.setEducationDegree(req.educationDegree().trim());
        profile.setEducationInstitution(req.educationInstitution().trim());
        profile.setEducationPeriod(blankToNull(req.educationPeriod()));
        profile.setCareerInterests(cleanList(req.careerInterests()));
        profile.setDeveloperJourney(req.developerJourney().trim());
        profile.setLearningGoals(req.learningGoals().trim());
        profile.setProblemSolvingApproach(req.problemSolvingApproach().trim());
        profile.setCurrentlyWorkingOn(req.currentlyWorkingOn().trim());
        profile.setEmail(blankToNull(req.email()));
        profile.setPhone(blankToNull(req.phone()));
        profile.setLocation(blankToNull(req.location()));
        profile.setProfileImageUrl(blankToNull(req.profileImageUrl()));
        profile.setResumeUrl(blankToNull(req.resumeUrl()));
        profile.setAvailableForFreelance(req.availableForFreelance());
        profile.setAvailabilityLabel(req.availabilityLabel().trim());
        return profileRepository.save(profile);
    }

    public Profile toggleAvailability(boolean available, String label) {
        Profile profile = profileRepository.findAll().stream().findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found."));
        profile.setAvailableForFreelance(available);
        if (label != null && !label.isBlank()) {
            profile.setAvailabilityLabel(label.trim());
        }
        return profileRepository.save(profile);
    }

    // --- Social Links ---
    @Transactional(readOnly = true)
    public List<SocialLink> getAllSocialLinks() {
        return socialLinkRepository.findAllByOrderByDisplayOrderAscIdAsc();
    }

    public SocialLink saveSocialLink(Long id, SocialLinkRequest req) {
        SocialLink entity = id == null ? new SocialLink()
                : socialLinkRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Social link not found"));
        entity.setPlatform(req.platform().trim());
        entity.setLabel(req.label().trim());
        entity.setUrl(blankToNull(req.url()));
        entity.setIconKey(req.iconKey().trim());
        entity.setDisplayOrder(req.displayOrder());
        entity.setVisible(req.visible());
        return socialLinkRepository.save(entity);
    }

    public void deleteSocialLink(Long id) {
        socialLinkRepository.deleteById(id);
    }

    // --- Skills ---
    @Transactional(readOnly = true)
    public List<Skill> getAllSkills() {
        return skillRepository.findAllByOrderByDisplayOrderAscIdAsc();
    }

    public Skill saveSkill(Long id, SkillRequest req) {
        Skill entity = id == null ? new Skill()
                : skillRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Skill not found"));
        entity.setName(req.name().trim());
        entity.setCategory(req.category());
        entity.setProficiency(req.proficiency());
        entity.setNotes(blankToNull(req.notes()));
        entity.setDisplayOrder(req.displayOrder());
        return skillRepository.save(entity);
    }

    public void deleteSkill(Long id) {
        skillRepository.deleteById(id);
    }

    // --- Projects ---
    @Transactional(readOnly = true)
    public List<Project> getAllProjects() {
        return projectRepository.findAllByOrderByDisplayOrderAscIdAsc();
    }

    public Project saveProject(Long id, ProjectRequest req) {
        Project project = id == null ? new Project()
                : projectRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Project not found"));

        String candidateSlug = (req.slug() == null || req.slug().isBlank())
                ? SlugUtil.toSlug(req.title())
                : SlugUtil.toSlug(req.slug());

        projectRepository.findBySlug(candidateSlug).ifPresent(existing -> {
            if (id == null || !existing.getId().equals(id)) {
                throw new BadRequestException("Another project already uses the slug: " + candidateSlug);
            }
        });

        project.setSlug(candidateSlug);
        project.setTitle(req.title().trim());
        project.setCategory(req.category());
        project.setShortDescription(req.shortDescription().trim());
        project.setProblemStatement(req.problemStatement().trim());
        project.setSolution(req.solution().trim());
        project.setFeatures(cleanList(req.features()));
        project.setTechStack(cleanList(req.techStack()));
        project.setPersonalContribution(req.personalContribution().trim());
        project.setHardwareDetails(blankToNull(req.hardwareDetails()));
        project.setSoftwareDetails(blankToNull(req.softwareDetails()));
        project.setTeamType(req.teamType());
        project.setDevelopmentStatus(req.developmentStatus());
        project.setGithubUrl(blankToNull(req.githubUrl()));
        project.setLiveDemoUrl(blankToNull(req.liveDemoUrl()));
        project.setThumbnailUrl(blankToNull(req.thumbnailUrl()));
        project.setKeyLearnings(cleanList(req.keyLearnings()));
        project.setFeatured(req.featured());
        project.setDisplayOrder(req.displayOrder());
        return projectRepository.save(project);
    }

    public List<Project> reorderProjects(List<Long> orderedIds) {
        Map<Long, Project> byId = projectRepository.findAllById(orderedIds).stream()
                .collect(Collectors.toMap(Project::getId, Function.identity()));
        for (int i = 0; i < orderedIds.size(); i++) {
            Project project = byId.get(orderedIds.get(i));
            if (project != null) {
                project.setDisplayOrder(i + 1);
            }
        }
        projectRepository.saveAll(byId.values());
        return projectRepository.findAllByOrderByDisplayOrderAscIdAsc();
    }

    public Project addProjectImage(Long projectId, ProjectImageRequest req) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
        ProjectImage img = new ProjectImage();
        img.setProject(project);
        img.setImageUrl(req.imageUrl().trim());
        img.setCaption(blankToNull(req.caption()));
        img.setDisplayOrder(req.displayOrder());
        project.getImages().add(img);
        return projectRepository.save(project);
    }

    public Project deleteProjectImage(Long projectId, Long imageId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
        project.getImages().removeIf(img -> img.getId().equals(imageId));
        return projectRepository.save(project);
    }

    public void deleteProject(Long id) {
        projectRepository.deleteById(id);
    }

    // --- Experience ---
    @Transactional(readOnly = true)
    public List<Experience> getAllExperiences() {
        return experienceRepository.findAllByOrderByDisplayOrderAscIdAsc();
    }

    public Experience saveExperience(Long id, ExperienceRequest req) {
        Experience entity = id == null ? new Experience()
                : experienceRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Experience not found"));
        entity.setTitle(req.title().trim());
        entity.setOrganization(req.organization().trim());
        entity.setRoleType(req.roleType());
        entity.setStartDate(blankToNull(req.startDate()));
        entity.setEndDate(req.current() ? null : blankToNull(req.endDate()));
        entity.setCurrent(req.current());
        entity.setLocation(blankToNull(req.location()));
        entity.setDescription(req.description().trim());
        entity.setHighlights(cleanList(req.highlights()));
        entity.setDisplayOrder(req.displayOrder());
        return experienceRepository.save(entity);
    }

    public void deleteExperience(Long id) {
        experienceRepository.deleteById(id);
    }

    // --- Achievements ---
    @Transactional(readOnly = true)
    public List<Achievement> getAllAchievements() {
        return achievementRepository.findAllByOrderByDisplayOrderAscIdAsc();
    }

    public Achievement saveAchievement(Long id, AchievementRequest req) {
        Achievement entity = id == null ? new Achievement()
                : achievementRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Achievement not found"));
        entity.setTitle(req.title().trim());
        entity.setCategory(req.category());
        entity.setIssuer(req.issuer().trim());
        entity.setAchievedDate(blankToNull(req.achievedDate()));
        entity.setDescription(req.description().trim());
        entity.setBadgeLabel(blankToNull(req.badgeLabel()));
        entity.setDisplayOrder(req.displayOrder());
        return achievementRepository.save(entity);
    }

    public void deleteAchievement(Long id) {
        achievementRepository.deleteById(id);
    }

    // --- Certificates ---
    @Transactional(readOnly = true)
    public List<Certificate> getAllCertificates() {
        return certificateRepository.findAllByOrderByDisplayOrderAscIdAsc();
    }

    public Certificate saveCertificate(Long id, CertificateRequest req) {
        Certificate entity = id == null ? new Certificate()
                : certificateRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Certificate not found"));
        entity.setTitle(req.title().trim());
        entity.setIssuingOrganization(req.issuingOrganization().trim());
        entity.setIssueDate(blankToNull(req.issueDate()));
        entity.setCredentialId(blankToNull(req.credentialId()));
        entity.setVerificationUrl(blankToNull(req.verificationUrl()));
        entity.setAssetUrl(blankToNull(req.assetUrl()));
        entity.setAssetType(req.assetType());
        entity.setDescription(blankToNull(req.description()));
        entity.setDisplayOrder(req.displayOrder());
        return certificateRepository.save(entity);
    }

    public void deleteCertificate(Long id) {
        certificateRepository.deleteById(id);
    }

    // --- Services ---
    @Transactional(readOnly = true)
    public List<ServiceOffering> getAllServices() {
        return serviceOfferingRepository.findAllByOrderByDisplayOrderAscIdAsc();
    }

    public ServiceOffering saveService(Long id, ServiceRequest req) {
        ServiceOffering entity = id == null ? new ServiceOffering()
                : serviceOfferingRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Service not found"));
        entity.setTitle(req.title().trim());
        entity.setCategory(req.category().trim());
        entity.setDescription(req.description().trim());
        entity.setDeliverables(cleanList(req.deliverables()));
        entity.setTechnologies(cleanList(req.technologies()));
        entity.setPricingDisplay(req.pricingDisplay().trim());
        entity.setInquiryCtaLabel(req.inquiryCtaLabel().trim());
        entity.setActive(req.active());
        entity.setDisplayOrder(req.displayOrder());
        return serviceOfferingRepository.save(entity);
    }

    public void deleteService(Long id) {
        serviceOfferingRepository.deleteById(id);
    }

    // --- Blog Posts ---
    @Transactional(readOnly = true)
    public List<BlogPost> getAllBlogPosts() {
        return blogPostRepository.findAllByOrderByPublishedAtDescIdDesc();
    }

    public BlogPost saveBlogPost(Long id, BlogPostRequest req) {
        BlogPost entity = id == null ? new BlogPost()
                : blogPostRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Blog post not found"));
        String candidateSlug = (req.slug() == null || req.slug().isBlank())
                ? SlugUtil.toSlug(req.title())
                : SlugUtil.toSlug(req.slug());

        blogPostRepository.findBySlug(candidateSlug).ifPresent(existing -> {
            if (id == null || !existing.getId().equals(id)) {
                throw new BadRequestException("Another article already uses the slug: " + candidateSlug);
            }
        });

        entity.setSlug(candidateSlug);
        entity.setTitle(req.title().trim());
        entity.setExcerpt(req.excerpt().trim());
        entity.setContent(req.content().trim());
        entity.setCategory(req.category());
        entity.setTags(cleanList(req.tags()));
        entity.setReadingTimeMinutes(Math.max(1, req.readingTimeMinutes()));
        entity.setPublished(req.published());
        if (req.published() && entity.getPublishedAt() == null) {
            entity.setPublishedAt(Instant.now());
        }
        entity.setCoverImageUrl(blankToNull(req.coverImageUrl()));
        return blogPostRepository.save(entity);
    }

    public void deleteBlogPost(Long id) {
        blogPostRepository.deleteById(id);
    }

    // --- Contact Messages ---
    @Transactional(readOnly = true)
    public List<ContactMessage> getAllContactMessages() {
        return contactMessageRepository.findAllByOrderByCreatedAtDesc();
    }

    public ContactMessage updateMessageStatus(Long id, ContactMessage.MessageStatus status) {
        ContactMessage message = contactMessageRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contact message not found"));
        message.setStatus(status);
        return contactMessageRepository.save(message);
    }

    public void deleteContactMessage(Long id) {
        contactMessageRepository.deleteById(id);
    }

    private String blankToNull(String value) {
        return (value == null || value.isBlank()) ? null : value.trim();
    }

    private List<String> cleanList(List<String> input) {
        if (input == null) {
            return List.of();
        }
        return input.stream()
                .filter(s -> s != null && !s.isBlank())
                .map(String::trim)
                .toList();
    }
}
