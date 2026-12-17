package com.jitesh.portfolio.entity;

import com.jitesh.portfolio.converter.StringListJsonConverter;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "profiles")
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false, length = 120)
    private String fullName;

    @Column(nullable = false, length = 200)
    private String headline;

    @Column(name = "short_intro", nullable = false, columnDefinition = "TEXT")
    private String shortIntro;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String biography;

    @Column(name = "education_degree", nullable = false, length = 200)
    private String educationDegree;

    @Column(name = "education_institution", nullable = false, length = 255)
    private String educationInstitution;

    @Column(name = "education_period", length = 100)
    private String educationPeriod;

    @Convert(converter = StringListJsonConverter.class)
    @Column(name = "career_interests_json", nullable = false, columnDefinition = "TEXT")
    private List<String> careerInterests = new ArrayList<>();

    @Column(name = "developer_journey", nullable = false, columnDefinition = "TEXT")
    private String developerJourney;

    @Column(name = "learning_goals", nullable = false, columnDefinition = "TEXT")
    private String learningGoals;

    @Column(name = "problem_solving_approach", nullable = false, columnDefinition = "TEXT")
    private String problemSolvingApproach;

    @Column(name = "currently_working_on", nullable = false, columnDefinition = "TEXT")
    private String currentlyWorkingOn;

    @Column(length = 160)
    private String email;

    @Column(length = 40)
    private String phone;

    @Column(length = 120)
    private String location;

    @Column(name = "profile_image_url", length = 500)
    private String profileImageUrl;

    @Column(name = "resume_url", length = 500)
    private String resumeUrl;

    @Column(name = "available_for_freelance", nullable = false)
    private boolean availableForFreelance = true;

    @Column(name = "availability_label", nullable = false, length = 160)
    private String availabilityLabel = "Open to internships & freelance projects";

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    @PreUpdate
    void touch() {
        this.updatedAt = Instant.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public String getHeadline() { return headline; }
    public void setHeadline(String headline) { this.headline = headline; }
    public String getShortIntro() { return shortIntro; }
    public void setShortIntro(String shortIntro) { this.shortIntro = shortIntro; }
    public String getBiography() { return biography; }
    public void setBiography(String biography) { this.biography = biography; }
    public String getEducationDegree() { return educationDegree; }
    public void setEducationDegree(String educationDegree) { this.educationDegree = educationDegree; }
    public String getEducationInstitution() { return educationInstitution; }
    public void setEducationInstitution(String educationInstitution) { this.educationInstitution = educationInstitution; }
    public String getEducationPeriod() { return educationPeriod; }
    public void setEducationPeriod(String educationPeriod) { this.educationPeriod = educationPeriod; }
    public List<String> getCareerInterests() { return careerInterests; }
    public void setCareerInterests(List<String> careerInterests) { this.careerInterests = careerInterests != null ? careerInterests : new ArrayList<>(); }
    public String getDeveloperJourney() { return developerJourney; }
    public void setDeveloperJourney(String developerJourney) { this.developerJourney = developerJourney; }
    public String getLearningGoals() { return learningGoals; }
    public void setLearningGoals(String learningGoals) { this.learningGoals = learningGoals; }
    public String getProblemSolvingApproach() { return problemSolvingApproach; }
    public void setProblemSolvingApproach(String problemSolvingApproach) { this.problemSolvingApproach = problemSolvingApproach; }
    public String getCurrentlyWorkingOn() { return currentlyWorkingOn; }
    public void setCurrentlyWorkingOn(String currentlyWorkingOn) { this.currentlyWorkingOn = currentlyWorkingOn; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getProfileImageUrl() { return profileImageUrl; }
    public void setProfileImageUrl(String profileImageUrl) { this.profileImageUrl = profileImageUrl; }
    public String getResumeUrl() { return resumeUrl; }
    public void setResumeUrl(String resumeUrl) { this.resumeUrl = resumeUrl; }
    public boolean isAvailableForFreelance() { return availableForFreelance; }
    public void setAvailableForFreelance(boolean availableForFreelance) { this.availableForFreelance = availableForFreelance; }
    public String getAvailabilityLabel() { return availabilityLabel; }
    public void setAvailabilityLabel(String availabilityLabel) { this.availabilityLabel = availabilityLabel; }
    public Instant getUpdatedAt() { return updatedAt; }
}
