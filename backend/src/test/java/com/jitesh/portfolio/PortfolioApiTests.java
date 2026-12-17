package com.jitesh.portfolio;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import static org.hamcrest.Matchers.*;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@ActiveProfiles("test")
class PortfolioApiTests {

    @Autowired
    private WebApplicationContext context;

    @Autowired
    private ObjectMapper objectMapper;

    private MockMvc mockMvc;

    @BeforeEach
    void setup() {
        this.mockMvc = MockMvcBuilders.webAppContextSetup(context)
                .apply(springSecurity())
                .build();
    }

    @Test
    void publicOverviewReturnsVerifiedInitialData() throws Exception {
        mockMvc.perform(get("/api/public/overview"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.profile.fullName").value("Jitesh Kumar Thakur"))
                .andExpect(jsonPath("$.projects", hasSize(3)))
                .andExpect(jsonPath("$.achievements[0].title", containsString("Nexgen Expo 2026")))
                .andExpect(jsonPath("$.services", hasSize(6)));
    }

    @Test
    void projectDetailResolvesBySlug() throws Exception {
        mockMvc.perform(get("/api/public/projects/smart-hostel-management-system"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Smart Hostel Management System"))
                .andExpect(jsonPath("$.teamType").value("TEAM"));
    }

    @Test
    void contactValidationAndHoneypotProtectionWork() throws Exception {
        // Invalid short message -> 400
        mockMvc.perform(post("/api/public/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "name": "Recruiter",
                                  "email": "recruiter@example.com",
                                  "subject": "Hello",
                                  "message": "Short"
                                }
                                """))
                .andExpect(status().isBadRequest());

        // Honeypot filled -> 400
        mockMvc.perform(post("/api/public/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "name": "Bot",
                                  "email": "bot@example.com",
                                  "subject": "Spam",
                                  "message": "This is a long enough message from a spam bot.",
                                  "website": "https://spam.example.com"
                                }
                                """))
                .andExpect(status().isBadRequest());

        // Valid contact submission -> 201
        mockMvc.perform(post("/api/public/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "name": "Hiring Manager",
                                  "email": "hiring@example.com",
                                  "subject": "Internship Inquiry",
                                  "message": "Hello Jitesh, we reviewed your Smart Hostel project and would like to connect."
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber());
    }

    @Test
    void adminRoutesRequireJwtAndAllowAuthenticatedCrud() throws Exception {
        mockMvc.perform(get("/api/admin/messages"))
                .andExpect(status().isUnauthorized());

        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "username": "testadmin",
                                  "password": "TestAdminPassword123!"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isString())
                .andReturn();

        JsonNode json = objectMapper.readTree(loginResult.getResponse().getContentAsString());
        String token = json.get("token").asText();

        mockMvc.perform(get("/api/admin/projects")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(3)));

        mockMvc.perform(patch("/api/admin/profile/availability")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "availableForFreelance": false,
                                  "availabilityLabel": "Focused on semester exams"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.availableForFreelance").value(false));
    }
}
