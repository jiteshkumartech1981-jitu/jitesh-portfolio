export type SkillCategory =
  | "PROGRAMMING_LANGUAGES"
  | "FRONTEND"
  | "BACKEND"
  | "DATABASES"
  | "TOOLS_PLATFORMS"
  | "OTHER";

export type ProficiencyLevel = "COMFORTABLE" | "CURRENTLY_LEARNING" | "FAMILIAR";

export type ProjectCategory =
  | "FULL_STACK"
  | "FRONTEND"
  | "BACKEND"
  | "JAVA"
  | "IOT"
  | "OTHER";

export type TeamType = "TEAM" | "INDIVIDUAL";

export type DevelopmentStatus =
  | "IN_PROGRESS"
  | "COMPLETED"
  | "PROTOTYPE"
  | "MAINTAINED";

export type ExperienceRoleType =
  | "INTERNSHIP"
  | "CAMPUS_AMBASSADOR"
  | "STUDENT_LEADERSHIP"
  | "HACKATHON"
  | "EVENT"
  | "VOLUNTEER"
  | "TEAM_PROJECT";

export type AchievementCategory =
  | "COMPETITION"
  | "HACKATHON"
  | "TECHNICAL_EVENT"
  | "WORKSHOP"
  | "OTHER";

export type BlogCategory =
  | "TUTORIAL"
  | "DEV_NOTES"
  | "CASE_STUDY"
  | "LEARNING"
  | "TECHNICAL";

export type MessageStatus = "NEW" | "READ" | "REPLIED" | "ARCHIVED";

export interface Profile {
  id: number;
  fullName: string;
  headline: string;
  shortIntro: string;
  biography: string;
  educationDegree: string;
  educationInstitution: string;
  educationPeriod?: string | null;
  careerInterests: string[];
  developerJourney: string;
  learningGoals: string;
  problemSolvingApproach: string;
  currentlyWorkingOn: string;
  email?: string | null;
  phone?: string | null;
  location?: string | null;
  profileImageUrl?: string | null;
  resumeUrl?: string | null;
  availableForFreelance: boolean;
  availabilityLabel: string;
  updatedAt?: string;
}

export interface SocialLink {
  id: number;
  platform: string;
  label: string;
  url?: string | null;
  iconKey: string;
  displayOrder: number;
  visible: boolean;
}

export interface Skill {
  id: number;
  name: string;
  category: SkillCategory;
  proficiency: ProficiencyLevel;
  notes?: string | null;
  displayOrder: number;
}

export interface ProjectImage {
  id: number;
  imageUrl: string;
  caption?: string | null;
  displayOrder: number;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  problemStatement: string;
  solution: string;
  features: string[];
  techStack: string[];
  personalContribution: string;
  hardwareDetails?: string | null;
  softwareDetails?: string | null;
  teamType: TeamType;
  developmentStatus: DevelopmentStatus;
  githubUrl?: string | null;
  liveDemoUrl?: string | null;
  thumbnailUrl?: string | null;
  keyLearnings: string[];
  images: ProjectImage[];
  featured: boolean;
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Experience {
  id: number;
  title: string;
  organization: string;
  roleType: ExperienceRoleType;
  startDate?: string | null;
  endDate?: string | null;
  current: boolean;
  location?: string | null;
  description: string;
  highlights: string[];
  displayOrder: number;
}

export interface Achievement {
  id: number;
  title: string;
  category: AchievementCategory;
  issuer: string;
  achievedDate?: string | null;
  description: string;
  badgeLabel?: string | null;
  displayOrder: number;
}

export interface Certificate {
  id: number;
  title: string;
  issuingOrganization: string;
  issueDate?: string | null;
  credentialId?: string | null;
  verificationUrl?: string | null;
  assetUrl?: string | null;
  assetType: "IMAGE" | "PDF";
  description?: string | null;
  displayOrder: number;
}

export interface ServiceOffering {
  id: number;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  technologies: string[];
  pricingDisplay: string;
  inquiryCtaLabel: string;
  active: boolean;
  displayOrder: number;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  tags: string[];
  readingTimeMinutes: number;
  published: boolean;
  publishedAt?: string | null;
  updatedAt?: string | null;
  coverImageUrl?: string | null;
}

export interface ContactMessage {
  id: number;
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  serviceInterest?: string | null;
  status: MessageStatus;
  createdAt: string;
}

export interface PortfolioOverview {
  profile: Profile;
  socialLinks: SocialLink[];
  skills: Skill[];
  projects: Project[];
  experiences: Experience[];
  achievements: Achievement[];
  certificates: Certificate[];
  services: ServiceOffering[];
  recentPosts: BlogPost[];
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  topics?: string[];
}
