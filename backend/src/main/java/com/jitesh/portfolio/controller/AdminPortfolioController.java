package com.jitesh.portfolio.controller;

import com.jitesh.portfolio.dto.*;
import com.jitesh.portfolio.entity.*;
import com.jitesh.portfolio.service.AdminContentService;
import com.jitesh.portfolio.service.FileStorageService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminPortfolioController {

    private final AdminContentService adminService;
    private final FileStorageService fileStorageService;

    public AdminPortfolioController(AdminContentService adminService, FileStorageService fileStorageService) {
        this.adminService = adminService;
        this.fileStorageService = fileStorageService;
    }

    // --- Profile & Availability ---
    @PutMapping("/profile")
    public Profile updateProfile(@Valid @RequestBody ProfileUpdateRequest request) {
        return adminService.updateProfile(request);
    }

    @PatchMapping("/profile/availability")
    public Profile toggleAvailability(@RequestBody Map<String, Object> body) {
        boolean available = Boolean.TRUE.equals(body.get("availableForFreelance"));
        Object labelObj = body.get("availabilityLabel");
        String label = labelObj instanceof String s ? s : null;
        return adminService.toggleAvailability(available, label);
    }

    // --- File Uploads ---
    @PostMapping("/upload")
    public Map<String, String> uploadFile(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "folder", defaultValue = "projects") String folder,
            @RequestParam(value = "pdfOnly", defaultValue = "false") boolean pdfOnly
    ) {
        String url = fileStorageService.store(file, folder, pdfOnly);
        return Map.of("url", url);
    }

    // --- Social Links ---
    @GetMapping("/social-links")
    public List<SocialLink> listSocialLinks() {
        return adminService.getAllSocialLinks();
    }

    @PostMapping("/social-links")
    @ResponseStatus(HttpStatus.CREATED)
    public SocialLink createSocialLink(@Valid @RequestBody SocialLinkRequest request) {
        return adminService.saveSocialLink(null, request);
    }

    @PutMapping("/social-links/{id}")
    public SocialLink updateSocialLink(@PathVariable Long id, @Valid @RequestBody SocialLinkRequest request) {
        return adminService.saveSocialLink(id, request);
    }

    @DeleteMapping("/social-links/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteSocialLink(@PathVariable Long id) {
        adminService.deleteSocialLink(id);
    }

    // --- Skills ---
    @GetMapping("/skills")
    public List<Skill> listSkills() {
        return adminService.getAllSkills();
    }

    @PostMapping("/skills")
    @ResponseStatus(HttpStatus.CREATED)
    public Skill createSkill(@Valid @RequestBody SkillRequest request) {
        return adminService.saveSkill(null, request);
    }

    @PutMapping("/skills/{id}")
    public Skill updateSkill(@PathVariable Long id, @Valid @RequestBody SkillRequest request) {
        return adminService.saveSkill(id, request);
    }

    @DeleteMapping("/skills/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteSkill(@PathVariable Long id) {
        adminService.deleteSkill(id);
    }

    // --- Projects ---
    @GetMapping("/projects")
    public List<Project> listProjects() {
        return adminService.getAllProjects();
    }

    @PostMapping("/projects")
    @ResponseStatus(HttpStatus.CREATED)
    public Project createProject(@Valid @RequestBody ProjectRequest request) {
        return adminService.saveProject(null, request);
    }

    @PutMapping("/projects/{id}")
    public Project updateProject(@PathVariable Long id, @Valid @RequestBody ProjectRequest request) {
        return adminService.saveProject(id, request);
    }

    @PutMapping("/projects/reorder")
    public List<Project> reorderProjects(@Valid @RequestBody ReorderRequest request) {
        return adminService.reorderProjects(request.orderedIds());
    }

    @PostMapping("/projects/{id}/images")
    public Project addProjectImage(@PathVariable Long id, @Valid @RequestBody ProjectImageRequest request) {
        return adminService.addProjectImage(id, request);
    }

    @DeleteMapping("/projects/{id}/images/{imageId}")
    public Project deleteProjectImage(@PathVariable Long id, @PathVariable Long imageId) {
        return adminService.deleteProjectImage(id, imageId);
    }

    @DeleteMapping("/projects/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteProject(@PathVariable Long id) {
        adminService.deleteProject(id);
    }

    // --- Experience ---
    @GetMapping("/experiences")
    public List<Experience> listExperiences() {
        return adminService.getAllExperiences();
    }

    @PostMapping("/experiences")
    @ResponseStatus(HttpStatus.CREATED)
    public Experience createExperience(@Valid @RequestBody ExperienceRequest request) {
        return adminService.saveExperience(null, request);
    }

    @PutMapping("/experiences/{id}")
    public Experience updateExperience(@PathVariable Long id, @Valid @RequestBody ExperienceRequest request) {
        return adminService.saveExperience(id, request);
    }

    @DeleteMapping("/experiences/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteExperience(@PathVariable Long id) {
        adminService.deleteExperience(id);
    }

    // --- Achievements ---
    @GetMapping("/achievements")
    public List<Achievement> listAchievements() {
        return adminService.getAllAchievements();
    }

    @PostMapping("/achievements")
    @ResponseStatus(HttpStatus.CREATED)
    public Achievement createAchievement(@Valid @RequestBody AchievementRequest request) {
        return adminService.saveAchievement(null, request);
    }

    @PutMapping("/achievements/{id}")
    public Achievement updateAchievement(@PathVariable Long id, @Valid @RequestBody AchievementRequest request) {
        return adminService.saveAchievement(id, request);
    }

    @DeleteMapping("/achievements/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAchievement(@PathVariable Long id) {
        adminService.deleteAchievement(id);
    }

    // --- Certificates ---
    @GetMapping("/certificates")
    public List<Certificate> listCertificates() {
        return adminService.getAllCertificates();
    }

    @PostMapping("/certificates")
    @ResponseStatus(HttpStatus.CREATED)
    public Certificate createCertificate(@Valid @RequestBody CertificateRequest request) {
        return adminService.saveCertificate(null, request);
    }

    @PutMapping("/certificates/{id}")
    public Certificate updateCertificate(@PathVariable Long id, @Valid @RequestBody CertificateRequest request) {
        return adminService.saveCertificate(id, request);
    }

    @DeleteMapping("/certificates/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCertificate(@PathVariable Long id) {
        adminService.deleteCertificate(id);
    }

    // --- Services ---
    @GetMapping("/services")
    public List<ServiceOffering> listServices() {
        return adminService.getAllServices();
    }

    @PostMapping("/services")
    @ResponseStatus(HttpStatus.CREATED)
    public ServiceOffering createService(@Valid @RequestBody ServiceRequest request) {
        return adminService.saveService(null, request);
    }

    @PutMapping("/services/{id}")
    public ServiceOffering updateService(@PathVariable Long id, @Valid @RequestBody ServiceRequest request) {
        return adminService.saveService(id, request);
    }

    @DeleteMapping("/services/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteService(@PathVariable Long id) {
        adminService.deleteService(id);
    }

    // --- Blog Posts ---
    @GetMapping("/blog")
    public List<BlogPost> listBlogPosts() {
        return adminService.getAllBlogPosts();
    }

    @PostMapping("/blog")
    @ResponseStatus(HttpStatus.CREATED)
    public BlogPost createBlogPost(@Valid @RequestBody BlogPostRequest request) {
        return adminService.saveBlogPost(null, request);
    }

    @PutMapping("/blog/{id}")
    public BlogPost updateBlogPost(@PathVariable Long id, @Valid @RequestBody BlogPostRequest request) {
        return adminService.saveBlogPost(id, request);
    }

    @DeleteMapping("/blog/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteBlogPost(@PathVariable Long id) {
        adminService.deleteBlogPost(id);
    }

    // --- Contact Messages ---
    @GetMapping("/messages")
    public List<ContactMessage> listMessages() {
        return adminService.getAllContactMessages();
    }

    @PatchMapping("/messages/{id}/status")
    public ContactMessage updateMessageStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body
    ) {
        ContactMessage.MessageStatus status = ContactMessage.MessageStatus.valueOf(body.get("status"));
        return adminService.updateMessageStatus(id, status);
    }

    @DeleteMapping("/messages/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteMessage(@PathVariable Long id) {
        adminService.deleteContactMessage(id);
    }
}
