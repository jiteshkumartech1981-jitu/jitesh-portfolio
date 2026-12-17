package com.jitesh.portfolio.service;

import com.jitesh.portfolio.entity.*;
import com.jitesh.portfolio.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final AdminUserRepository adminUserRepository;
    private final ProfileRepository profileRepository;
    private final SocialLinkRepository socialLinkRepository;
    private final SkillRepository skillRepository;
    private final ProjectRepository projectRepository;
    private final ExperienceRepository experienceRepository;
    private final AchievementRepository achievementRepository;
    private final ServiceOfferingRepository serviceOfferingRepository;
    private final BlogPostRepository blogPostRepository;
    private final PasswordEncoder passwordEncoder;

    private final String adminUsername;
    private final String adminEmail;
    private final String adminPassword;
    private final String adminFullName;

    public DataSeeder(
            AdminUserRepository adminUserRepository,
            ProfileRepository profileRepository,
            SocialLinkRepository socialLinkRepository,
            SkillRepository skillRepository,
            ProjectRepository projectRepository,
            ExperienceRepository experienceRepository,
            AchievementRepository achievementRepository,
            ServiceOfferingRepository serviceOfferingRepository,
            BlogPostRepository blogPostRepository,
            PasswordEncoder passwordEncoder,
            @Value("${app.admin.username:}") String adminUsername,
            @Value("${app.admin.email:}") String adminEmail,
            @Value("${app.admin.password:}") String adminPassword,
            @Value("${app.admin.full-name:Jitesh Kumar Thakur}") String adminFullName
    ) {
        this.adminUserRepository = adminUserRepository;
        this.profileRepository = profileRepository;
        this.socialLinkRepository = socialLinkRepository;
        this.skillRepository = skillRepository;
        this.projectRepository = projectRepository;
        this.experienceRepository = experienceRepository;
        this.achievementRepository = achievementRepository;
        this.serviceOfferingRepository = serviceOfferingRepository;
        this.blogPostRepository = blogPostRepository;
        this.passwordEncoder = passwordEncoder;
        this.adminUsername = adminUsername;
        this.adminEmail = adminEmail;
        this.adminPassword = adminPassword;
        this.adminFullName = adminFullName;
    }

    @Override
    @Transactional
    public void run(String... args) {
        seedAdminIfConfigured();
        seedProfile();
        seedSocialLinks();
        seedSkills();
        seedProjects();
        seedExperiences();
        seedAchievements();
        seedServices();
        seedBlogPosts();
    }

    private void seedAdminIfConfigured() {
        if (adminUsername == null || adminUsername.isBlank()
                || adminPassword == null || adminPassword.isBlank()) {
            if (adminUserRepository.count() == 0) {
                log.warn("No admin account exists and APP_ADMIN_USERNAME / APP_ADMIN_PASSWORD are not set. Admin login is disabled until configured via environment variables.");
            }
            return;
        }
        String resolvedEmail = (adminEmail == null || adminEmail.isBlank())
                ? adminUsername.trim() + "@localhost.localdomain"
                : adminEmail.trim();

        AdminUser admin = adminUserRepository.findByUsername(adminUsername.trim())
                .orElseGet(AdminUser::new);
        admin.setUsername(adminUsername.trim());
        admin.setEmail(resolvedEmail);
        admin.setFullName(adminFullName);
        admin.setPasswordHash(passwordEncoder.encode(adminPassword));
        admin.setRole("ROLE_ADMIN");
        adminUserRepository.save(admin);
        log.info("Synchronized admin account '{}' from environment configuration.", admin.getUsername());
    }

    private void seedProfile() {
        if (profileRepository.count() > 0) {
            return;
        }
        Profile profile = new Profile();
        profile.setFullName("Jitesh Kumar Thakur");
        profile.setHeadline("Aspiring Software Engineer | Full Stack Developer");
        profile.setShortIntro("Second-year B.Tech Computer Science & Engineering student building clean, practical web applications and backend systems with Java, Spring Boot, MySQL, and modern TypeScript.");
        profile.setBiography("I am Jitesh Kumar Thakur, a second-year B.Tech Computer Science and Engineering (CSE) student at Puran Murti Vidyapeeth, affiliated with Deenbandhu Chhotu Ram University of Science and Technology. I focus on strengthening my software engineering fundamentals while building real-world team and individual projects.");
        profile.setEducationDegree("B.Tech in Computer Science and Engineering (CSE), Second Year");
        profile.setEducationInstitution("Puran Murti Vidyapeeth, affiliated with Deenbandhu Chhotu Ram University of Science and Technology");
        profile.setEducationPeriod("Second Year (Ongoing)");
        profile.setCareerInterests(List.of(
                "Software Engineering",
                "Full Stack Development",
                "Backend Development",
                "Web Application Development",
                "Problem Solving",
                "Open Source",
                "Freelancing"
        ));
        profile.setDeveloperJourney("My journey started with core programming and problem solving, then expanded into building structured backend APIs with Java and Spring Boot, relational schemas in MySQL, and responsive frontend interfaces.");
        profile.setLearningGoals("Deepening backend architecture skills in Spring Boot & REST API design, strengthening Data Structures & Algorithms, improving React/Next.js full-stack fluency, and contributing to open-source projects.");
        profile.setProblemSolvingApproach("Break down ambiguous requirements into clear data models and API contracts, validate edge cases early, write readable and maintainable modules, and test end-to-end user flows.");
        profile.setCurrentlyWorkingOn("Expanding my personal developer portfolio platform and refining full-stack projects with clean documentation and deployment pipelines.");
        profile.setAvailableForFreelance(true);
        profile.setAvailabilityLabel("Open to internships, team collaborations & freelance projects");
        profileRepository.save(profile);
    }

    private void seedSocialLinks() {
        if (socialLinkRepository.count() > 0) {
            return;
        }
        socialLinkRepository.saveAll(List.of(
                createSocial("GitHub", "GitHub", "https://github.com/jiteshkumartech1981-jitu", "github", 1, true),
                createSocial("LinkedIn", "LinkedIn", "https://www.linkedin.com/in/jiteshkumarthakur/", "linkedin", 2, true),
                createSocial("Freelancer", "Freelancer", null, "briefcase", 3, true)
        ));
    }

    private SocialLink createSocial(String platform, String label, String url, String iconKey, int order, boolean visible) {
        SocialLink s = new SocialLink();
        s.setPlatform(platform);
        s.setLabel(label);
        s.setUrl(url);
        s.setIconKey(iconKey);
        s.setDisplayOrder(order);
        s.setVisible(visible);
        return s;
    }

    private void seedSkills() {
        if (skillRepository.count() > 0) {
            return;
        }
        skillRepository.saveAll(List.of(
                createSkill("Java", Skill.SkillCategory.PROGRAMMING_LANGUAGES, Skill.ProficiencyLevel.COMFORTABLE, "Object-oriented design & backend services", 1),
                createSkill("SQL", Skill.SkillCategory.PROGRAMMING_LANGUAGES, Skill.ProficiencyLevel.COMFORTABLE, "Relational queries & schema design", 2),
                createSkill("JavaScript / TypeScript", Skill.SkillCategory.PROGRAMMING_LANGUAGES, Skill.ProficiencyLevel.CURRENTLY_LEARNING, "Modern ES & typed frontend apps", 3),
                createSkill("Dart", Skill.SkillCategory.PROGRAMMING_LANGUAGES, Skill.ProficiencyLevel.FAMILIAR, "Used alongside Flutter in team projects", 4),
                createSkill("HTML5 & CSS3", Skill.SkillCategory.FRONTEND, Skill.ProficiencyLevel.COMFORTABLE, "Semantic markup & responsive layouts", 5),
                createSkill("React / Next.js", Skill.SkillCategory.FRONTEND, Skill.ProficiencyLevel.CURRENTLY_LEARNING, "Component architecture & App Router", 6),
                createSkill("Tailwind CSS", Skill.SkillCategory.FRONTEND, Skill.ProficiencyLevel.CURRENTLY_LEARNING, "Design systems & utility styling", 7),
                createSkill("Flutter", Skill.SkillCategory.FRONTEND, Skill.ProficiencyLevel.FAMILIAR, "Cross-platform mobile UI in team project", 8),
                createSkill("Spring Boot", Skill.SkillCategory.BACKEND, Skill.ProficiencyLevel.COMFORTABLE, "REST APIs, validation & security", 9),
                createSkill("RESTful API Design", Skill.SkillCategory.BACKEND, Skill.ProficiencyLevel.COMFORTABLE, "JSON contracts & status handling", 10),
                createSkill("Spring Security", Skill.SkillCategory.BACKEND, Skill.ProficiencyLevel.CURRENTLY_LEARNING, "JWT authentication & role-based guards", 11),
                createSkill("MySQL", Skill.SkillCategory.DATABASES, Skill.ProficiencyLevel.COMFORTABLE, "Relational modeling & JPA integration", 12),
                createSkill("Git & GitHub", Skill.SkillCategory.TOOLS_PLATFORMS, Skill.ProficiencyLevel.COMFORTABLE, "Branching, PRs & collaboration", 13),
                createSkill("Postman", Skill.SkillCategory.TOOLS_PLATFORMS, Skill.ProficiencyLevel.COMFORTABLE, "API endpoint testing & collections", 14),
                createSkill("Data Structures & Algorithms", Skill.SkillCategory.OTHER, Skill.ProficiencyLevel.CURRENTLY_LEARNING, "Problem solving & complexity analysis", 15),
                createSkill("IoT Prototyping Concepts", Skill.SkillCategory.OTHER, Skill.ProficiencyLevel.FAMILIAR, "Sensor-driven decision workflows", 16)
        ));
    }

    private Skill createSkill(String name, Skill.SkillCategory category, Skill.ProficiencyLevel proficiency, String notes, int order) {
        Skill s = new Skill();
        s.setName(name);
        s.setCategory(category);
        s.setProficiency(proficiency);
        s.setNotes(notes);
        s.setDisplayOrder(order);
        return s;
    }

    private void seedProjects() {
        if (projectRepository.count() > 0) {
            return;
        }
        Project hostel = new Project();
        hostel.setSlug("smart-hostel-management-system");
        hostel.setTitle("Smart Hostel Management System");
        hostel.setCategory(Project.ProjectCategory.FULL_STACK);
        hostel.setShortDescription("Role-based hostel administration and gate entry/exit tracking system built with Java, Spring Boot, MySQL, and Flutter.");
        hostel.setProblemStatement("Traditional hostel registers rely on manual paper logs for student gate entries and exits, making real-time verification by guards, administrative oversight, and timely parent communication slow and error-prone.");
        hostel.setSolution("Designed a centralized backend and mobile-connected workflow supporting Student, Admin, and Guard roles with structured gate entry/exit tracking, OTP-based password reset, and parent notification support.");
        hostel.setFeatures(List.of(
                "Role-based workflows for Student, Admin, and Guard",
                "Gate entry and exit tracking logs",
                "OTP-based password reset flow",
                "Parent notification functionality",
                "API endpoints verified via Postman"
        ));
        hostel.setTechStack(List.of("Java", "Spring Boot", "MySQL", "Flutter (Dart)", "Postman"));
        hostel.setPersonalContribution("Editable placeholder: Enter your actual personal contribution (e.g., REST APIs, database schema, OTP workflow, or Flutter screens) from the Admin Dashboard.");
        hostel.setSoftwareDetails("Spring Boot REST API with MySQL persistence, Flutter (Dart) mobile interface, and Postman API test collections.");
        hostel.setTeamType(Project.TeamType.TEAM);
        hostel.setDevelopmentStatus(Project.DevelopmentStatus.COMPLETED);
        hostel.setKeyLearnings(List.of(
                "Designing role-separated backend APIs for Student, Admin, and Guard actors",
                "Structuring relational MySQL tables for gate logs and user verification",
                "Testing multi-step flows such as OTP password reset with Postman"
        ));
        hostel.setFeatured(true);
        hostel.setDisplayOrder(1);

        Project agri = new Project();
        agri.setSlug("smart-agriculture-iot-irrigation");
        agri.setTitle("Smart Agriculture IoT-Based Irrigation System");
        agri.setCategory(Project.ProjectCategory.IOT);
        agri.setShortDescription("Soil moisture-driven smart irrigation concept recognized with Third Position at Nexgen Expo 2026.");
        agri.setProblemStatement("Manual irrigation schedules often waste water through over-watering or stress crops through delayed watering because field soil moisture changes dynamically.");
        agri.setSolution("Built an IoT-based irrigation concept that monitors soil moisture levels and automatically supports irrigation decisions based on real-time moisture thresholds.");
        agri.setFeatures(List.of(
                "Soil moisture-based irrigation decision logic",
                "Automated irrigation support driven by sensor thresholds",
                "Team-presented working concept awarded Third Position at Nexgen Expo 2026"
        ));
        agri.setTechStack(List.of("IoT Sensors", "Soil Moisture Sensing", "Embedded Control Logic"));
        agri.setPersonalContribution("Editable placeholder: Enter your exact personal contribution to the team project via the Admin Dashboard.");
        agri.setHardwareDetails("Editable placeholder: Add the microcontroller, soil moisture sensor, relay, and water pump hardware details.");
        agri.setSoftwareDetails("Editable placeholder: Add firmware/control logic and monitoring software details.");
        agri.setTeamType(Project.TeamType.TEAM);
        agri.setDevelopmentStatus(Project.DevelopmentStatus.PROTOTYPE);
        agri.setKeyLearnings(List.of(
                "Translating physical sensor thresholds into deterministic irrigation decisions",
                "Collaborating in a multidisciplinary team for live expo demonstration",
                "Communicating technical trade-offs clearly to judges at Nexgen Expo 2026"
        ));
        agri.setFeatured(true);
        agri.setDisplayOrder(2);

        Project portfolio = new Project();
        portfolio.setSlug("personal-developer-portfolio");
        portfolio.setTitle("Personal Developer Portfolio");
        portfolio.setCategory(Project.ProjectCategory.FULL_STACK);
        portfolio.setShortDescription("Full-stack personal developer portfolio and content management system built with Next.js, TypeScript, Tailwind CSS, Spring Boot, and MySQL.");
        portfolio.setProblemStatement("Maintaining a single, accurate developer presence across LinkedIn, GitHub, Freelancer, and internship applications requires updating projects, skills, certificates, and notes without redeploying static code.");
        portfolio.setSolution("Engineered a full-stack portfolio combining a fast, accessible Next.js frontend (with dark/light mode, GitHub integration, and SEO metadata) and a Spring Boot + MySQL backend with a secure Admin Dashboard.");
        portfolio.setFeatures(List.of(
                "Dynamic projects, skills, experience, achievements, services, and blog CRUD",
                "Secure JWT-protected Admin Dashboard with file uploads",
                "Public GitHub repository integration with graceful fallback",
                "Contact form with validation, spam protection, and optional SMTP alerts"
        ));
        portfolio.setTechStack(List.of("Next.js", "TypeScript", "Tailwind CSS", "Java", "Spring Boot", "MySQL"));
        portfolio.setPersonalContribution("Designed and built the full-stack architecture, UI design system, database schema, REST API, and admin content management workflow.");
        portfolio.setSoftwareDetails("Next.js App Router frontend communicating with a Spring Boot REST API backed by MySQL.");
        portfolio.setTeamType(Project.TeamType.INDIVIDUAL);
        portfolio.setDevelopmentStatus(Project.DevelopmentStatus.IN_PROGRESS);
        portfolio.setKeyLearnings(List.of(
                "Structuring clean DTOs and validation boundaries between Next.js and Spring Boot",
                "Implementing accessible dark/light theming without layout shift",
                "Securing admin mutations and file uploads cleanly"
        ));
        portfolio.setFeatured(true);
        portfolio.setDisplayOrder(3);

        projectRepository.saveAll(List.of(hostel, agri, portfolio));
    }

    private void seedExperiences() {
        if (experienceRepository.count() > 0) {
            return;
        }
        Experience e1 = new Experience();
        e1.setTitle("Team Contributor — Smart Hostel Management System");
        e1.setOrganization("Academic / Team Engineering Project");
        e1.setRoleType(Experience.ExperienceRoleType.TEAM_PROJECT);
        e1.setStartDate("2026");
        e1.setEndDate("2026");
        e1.setCurrent(false);
        e1.setLocation("Puran Murti Vidyapeeth");
        e1.setDescription("Collaborated in a team to build a multi-role hostel management system covering Student, Admin, and Guard workflows with Java, Spring Boot, MySQL, Flutter (Dart), and Postman.");
        e1.setHighlights(List.of(
                "Built within a multi-role system architecture (Student, Admin, Guard)",
                "Supported gate entry/exit tracking, OTP password reset, and parent notifications",
                "Editable via Admin Dashboard to reflect exact personal responsibilities"
        ));
        e1.setDisplayOrder(1);

        Experience e2 = new Experience();
        e2.setTitle("Team Member — Nexgen Expo 2026 Project");
        e2.setOrganization("Nexgen Expo 2026");
        e2.setRoleType(Experience.ExperienceRoleType.EVENT);
        e2.setStartDate("2026");
        e2.setEndDate("2026");
        e2.setCurrent(false);
        e2.setDescription("Presented the Smart Agriculture IoT-Based Irrigation System in a team showcase and earned Third Position.");
        e2.setHighlights(List.of(
                "Demonstrated soil moisture-based automated irrigation decision logic",
                "Awarded Third Position at Nexgen Expo 2026"
        ));
        e2.setDisplayOrder(2);

        experienceRepository.saveAll(List.of(e1, e2));
    }

    private void seedAchievements() {
        if (achievementRepository.count() > 0) {
            return;
        }
        Achievement a = new Achievement();
        a.setTitle("Nexgen Expo 2026 — Third Position");
        a.setCategory(Achievement.AchievementCategory.COMPETITION);
        a.setIssuer("Nexgen Expo 2026");
        a.setAchievedDate("2026");
        a.setDescription("Secured Third Position as part of the team presenting the Smart Agriculture IoT-Based Irrigation System, demonstrating automated irrigation decision support driven by soil moisture readings.");
        a.setBadgeLabel("3rd Place");
        a.setDisplayOrder(1);
        achievementRepository.save(a);
    }

    private void seedServices() {
        if (serviceOfferingRepository.count() > 0) {
            return;
        }
        serviceOfferingRepository.saveAll(List.of(
                createService("Basic Responsive Website Development", "Web Development",
                        "Clean, mobile-first static or dynamic websites tailored for individuals, students, or small projects with strong accessibility and clear structure.",
                        List.of("Responsive desktop, tablet, and mobile layouts", "Semantic HTML & SEO metadata", "Clean source code & deployment guidance"),
                        List.of("HTML5", "CSS3", "Tailwind CSS", "Next.js"), 1),
                createService("Frontend Development", "Frontend",
                        "Component-driven user interfaces built with React, Next.js, and TypeScript, focusing on readability, clean state handling, and responsive interactions.",
                        List.of("Reusable UI components", "Dark/light theme support", "API integration & loading/error states"),
                        List.of("React", "Next.js", "TypeScript", "Tailwind CSS"), 2),
                createService("Portfolio Website Development", "Portfolio",
                        "Custom personal portfolio websites for students, developers, and creators looking to present projects, skills, and contact channels professionally.",
                        List.of("Custom layout & project showcase pages", "Resume link & social integrations", "Contact form integration"),
                        List.of("Next.js", "TypeScript", "Tailwind CSS"), 3),
                createService("Basic Backend API Development", "Backend",
                        "Structured RESTful APIs built with Java and Spring Boot featuring input validation, clean error responses, and organized controller-service layers.",
                        List.of("REST endpoints with JSON DTOs", "Input validation & exception handling", "Postman collection for testing"),
                        List.of("Java", "Spring Boot", "Postman"), 4),
                createService("Database Integration", "Database",
                        "Relational schema design and backend integration with MySQL and Spring Data JPA for reliable persistence and structured queries.",
                        List.of("Normalized MySQL schema", "JPA entity & repository mapping", "Seed & migration SQL scripts"),
                        List.of("MySQL", "Spring Data JPA", "SQL"), 5),
                createService("Website Bug Fixing", "Maintenance",
                        "Diagnosing and resolving layout issues, broken form validations, responsive glitches, or API integration bugs in existing web projects.",
                        List.of("Root-cause diagnosis", "Clean targeted fix", "Verification across breakpoints"),
                        List.of("HTML/CSS", "JavaScript", "React", "Java"), 6)
        ));
    }

    private ServiceOffering createService(String title, String category, String description, List<String> deliverables, List<String> tech, int order) {
        ServiceOffering s = new ServiceOffering();
        s.setTitle(title);
        s.setCategory(category);
        s.setDescription(description);
        s.setDeliverables(deliverables);
        s.setTechnologies(tech);
        s.setPricingDisplay("Request a Quote");
        s.setInquiryCtaLabel("Request a Quote");
        s.setActive(true);
        s.setDisplayOrder(order);
        return s;
    }

    private void seedBlogPosts() {
        if (blogPostRepository.count() > 0) {
            return;
        }
        BlogPost p1 = new BlogPost();
        p1.setSlug("structuring-role-based-apis-in-spring-boot");
        p1.setTitle("Structuring Role-Based REST APIs in Spring Boot for Multi-Actor Systems");
        p1.setExcerpt("Notes from building multi-role workflows like Student, Admin, and Guard in a Smart Hostel Management System with Spring Boot and MySQL.");
        p1.setContent("""
                ## Why Clear Role Boundaries Matter

                When designing a system with distinct actors—such as **Students**, **Guards**, and **Admins** in a hostel management platform—mixing permissions inside ad-hoc endpoints quickly becomes fragile.

                ### Practical Lessons

                1. **Model explicit roles and action boundaries**: Separate what a student can request (viewing their own pass/log status or triggering an OTP reset) from what a guard logs (gate entry/exit timestamps) and what an admin manages.
                2. **Keep DTOs focused**: Never expose database entities directly; use dedicated request and response records so validation annotations stay explicit.
                3. **Verify flows early in Postman**: Testing error states (expired OTP, unauthorized role, missing fields) alongside happy paths saves hours when integrating mobile or web clients.

                *This note is editable and extensible directly from the portfolio Admin Dashboard.*""");
        p1.setCategory(BlogPost.BlogCategory.DEV_NOTES);
        p1.setTags(List.of("Java", "Spring Boot", "REST API", "MySQL"));
        p1.setReadingTimeMinutes(3);
        p1.setPublished(true);
        p1.setPublishedAt(Instant.now());

        BlogPost p2 = new BlogPost();
        p2.setSlug("sensor-thresholds-to-decisions-iot-irrigation");
        p2.setTitle("From Soil Moisture Readings to Practical Irrigation Decisions");
        p2.setExcerpt("Reflections from building our Nexgen Expo 2026 Smart Agriculture IoT-Based Irrigation System as a second-year engineering team.");
        p2.setContent("""
                ## Turning Raw Sensor Data into Reliable Actions

                During **Nexgen Expo 2026**, our team worked on an IoT-based irrigation concept centered on soil moisture sensing.

                ### Key Engineering Takeaways

                - **Threshold stability matters**: Raw readings fluctuate, so establishing sensible moisture ranges prevents rapid pump toggling.
                - **Simplicity aids reliability**: A clear, explainable decision loop is easier to debug during live demonstrations and easier for end users to trust.
                - **Team communication**: Translating hardware behavior into clear problem/solution storytelling helped us earn **Third Position** at the expo.

                *Edit or expand this article anytime from the Admin Dashboard.*""");
        p2.setCategory(BlogPost.BlogCategory.LEARNING);
        p2.setTags(List.of("IoT", "Team Project", "Nexgen Expo 2026"));
        p2.setReadingTimeMinutes(3);
        p2.setPublished(true);
        p2.setPublishedAt(Instant.now());

        blogPostRepository.saveAll(List.of(p1, p2));
    }
}
