package com.jitesh.portfolio.entity;

import com.jitesh.portfolio.converter.StringListJsonConverter;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "services")
public class ServiceOffering {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 160)
    private String title;

    @Column(nullable = false, length = 80)
    private String category;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Convert(converter = StringListJsonConverter.class)
    @Column(name = "deliverables_json", nullable = false, columnDefinition = "TEXT")
    private List<String> deliverables = new ArrayList<>();

    @Convert(converter = StringListJsonConverter.class)
    @Column(name = "technologies_json", nullable = false, columnDefinition = "TEXT")
    private List<String> technologies = new ArrayList<>();

    @Column(name = "pricing_display", nullable = false, length = 100)
    private String pricingDisplay = "Request a Quote";

    @Column(name = "inquiry_cta_label", nullable = false, length = 80)
    private String inquiryCtaLabel = "Request a Quote";

    @Column(nullable = false)
    private boolean active = true;

    @Column(name = "display_order", nullable = false)
    private int displayOrder;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public List<String> getDeliverables() { return deliverables; }
    public void setDeliverables(List<String> deliverables) { this.deliverables = deliverables != null ? deliverables : new ArrayList<>(); }
    public List<String> getTechnologies() { return technologies; }
    public void setTechnologies(List<String> technologies) { this.technologies = technologies != null ? technologies : new ArrayList<>(); }
    public String getPricingDisplay() { return pricingDisplay; }
    public void setPricingDisplay(String pricingDisplay) { this.pricingDisplay = pricingDisplay; }
    public String getInquiryCtaLabel() { return inquiryCtaLabel; }
    public void setInquiryCtaLabel(String inquiryCtaLabel) { this.inquiryCtaLabel = inquiryCtaLabel; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
    public int getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(int displayOrder) { this.displayOrder = displayOrder; }
}
