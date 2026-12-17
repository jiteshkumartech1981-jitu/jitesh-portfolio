package com.jitesh.portfolio.controller;

import com.jitesh.portfolio.dto.ContactRequest;
import com.jitesh.portfolio.dto.PortfolioOverviewResponse;
import com.jitesh.portfolio.entity.BlogPost;
import com.jitesh.portfolio.entity.ContactMessage;
import com.jitesh.portfolio.entity.Project;
import com.jitesh.portfolio.service.ContactService;
import com.jitesh.portfolio.service.PortfolioPublicService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/public")
public class PublicPortfolioController {

    private final PortfolioPublicService portfolioPublicService;
    private final ContactService contactService;

    public PublicPortfolioController(
            PortfolioPublicService portfolioPublicService,
            ContactService contactService
    ) {
        this.portfolioPublicService = portfolioPublicService;
        this.contactService = contactService;
    }

    @GetMapping("/overview")
    public PortfolioOverviewResponse overview() {
        return portfolioPublicService.getOverview();
    }

    @GetMapping("/projects")
    public List<Project> projects(@RequestParam(required = false) Project.ProjectCategory category) {
        return portfolioPublicService.getProjects(category);
    }

    @GetMapping("/projects/{slug}")
    public Project projectBySlug(@PathVariable String slug) {
        return portfolioPublicService.getProjectBySlug(slug);
    }

    @GetMapping("/blog")
    public List<BlogPost> blogPosts() {
        return portfolioPublicService.getPublishedPosts();
    }

    @GetMapping("/blog/{slug}")
    public BlogPost blogPostBySlug(@PathVariable String slug) {
        return portfolioPublicService.getPublishedPostBySlug(slug);
    }

    @PostMapping("/contact")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> submitContact(
            @Valid @RequestBody ContactRequest request,
            HttpServletRequest httpRequest
    ) {
        String forwardedFor = httpRequest.getHeader("X-Forwarded-For");
        String clientIp = (forwardedFor != null && !forwardedFor.isBlank())
                ? forwardedFor.split(",")[0].trim()
                : httpRequest.getRemoteAddr();
        ContactMessage saved = contactService.submitContact(request, clientIp);
        return Map.of(
                "id", saved.getId(),
                "message", "Thank you for reaching out. Your message has been received."
        );
    }
}
