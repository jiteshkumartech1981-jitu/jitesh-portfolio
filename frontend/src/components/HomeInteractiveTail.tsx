"use client";

import { useState } from "react";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { BlogPreviewSection } from "@/components/sections/BlogPreviewSection";
import { ContactSection } from "@/components/sections/ContactSection";
import type { PortfolioOverview } from "@/types/portfolio";

export function HomeInteractiveTail({ overview }: { overview: PortfolioOverview }) {
  const [selectedService, setSelectedService] = useState<string>("");

  return (
    <>
      <ServicesSection
        services={overview.services}
        profile={overview.profile}
        onSelectService={(title) => setSelectedService(title)}
      />
      <BlogPreviewSection posts={overview.recentPosts} />
      <ContactSection
        profile={overview.profile}
        socialLinks={overview.socialLinks}
        services={overview.services}
        selectedService={selectedService}
      />
    </>
  );
}
