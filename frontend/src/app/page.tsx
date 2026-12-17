import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { HomeInteractiveTail } from "@/components/HomeInteractiveTail";
import { getPortfolioOverview } from "@/lib/api";
import { fetchPublicGitHubRepos } from "@/lib/github";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ data: overview }, github] = await Promise.all([
    getPortfolioOverview(),
    fetchPublicGitHubRepos(),
  ]);

  return (
    <>
      <Navbar resumeUrl={overview.profile.resumeUrl} />
      <main className="flex-1">
        <HeroSection profile={overview.profile} socialLinks={overview.socialLinks} />
        <AboutSection profile={overview.profile} />
        <SkillsSection skills={overview.skills} />
        <ProjectsSection projects={overview.projects} />
        <ExperienceSection experiences={overview.experiences} />
        <AchievementsSection
          achievements={overview.achievements}
          certificates={overview.certificates}
        />
        <GitHubSection github={github} />
        <HomeInteractiveTail overview={overview} />
      </main>
      <Footer profile={overview.profile} socialLinks={overview.socialLinks} />
    </>
  );
}
