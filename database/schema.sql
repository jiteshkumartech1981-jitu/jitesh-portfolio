-- ============================================================================
-- Developer Portfolio Database Schema (MySQL 8.0+)
-- Owner: Jitesh Kumar Thakur
-- ============================================================================

CREATE DATABASE IF NOT EXISTS jitesh_portfolio
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE jitesh_portfolio;

-- 1. Admin Users
CREATE TABLE IF NOT EXISTS admins (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(64) NOT NULL UNIQUE,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  role VARCHAR(32) NOT NULL DEFAULT 'ROLE_ADMIN',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Owner Profile (single editable record)
CREATE TABLE IF NOT EXISTS profiles (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  headline VARCHAR(200) NOT NULL,
  short_intro TEXT NOT NULL,
  biography TEXT NOT NULL,
  education_degree VARCHAR(200) NOT NULL,
  education_institution VARCHAR(255) NOT NULL,
  education_period VARCHAR(100) NULL,
  career_interests_json TEXT NOT NULL,
  developer_journey TEXT NOT NULL,
  learning_goals TEXT NOT NULL,
  problem_solving_approach TEXT NOT NULL,
  currently_working_on TEXT NOT NULL,
  email VARCHAR(160) NULL,
  phone VARCHAR(40) NULL,
  location VARCHAR(120) NULL,
  profile_image_url VARCHAR(500) NULL,
  resume_url VARCHAR(500) NULL,
  available_for_freelance BOOLEAN NOT NULL DEFAULT TRUE,
  availability_label VARCHAR(160) NOT NULL DEFAULT 'Open to internships & freelance projects',
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Social Links
CREATE TABLE IF NOT EXISTS social_links (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  platform VARCHAR(60) NOT NULL,
  label VARCHAR(100) NOT NULL,
  url VARCHAR(500) NULL,
  icon_key VARCHAR(40) NOT NULL,
  display_order INT NOT NULL DEFAULT 0,
  visible BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

-- 4. Technical Skills
CREATE TABLE IF NOT EXISTS skills (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(40) NOT NULL,
  proficiency VARCHAR(40) NOT NULL,
  notes VARCHAR(200) NULL,
  display_order INT NOT NULL DEFAULT 0,
  INDEX idx_skills_category (category)
) ENGINE=InnoDB;

-- 5. Projects
CREATE TABLE IF NOT EXISTS projects (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(140) NOT NULL UNIQUE,
  title VARCHAR(180) NOT NULL,
  category VARCHAR(40) NOT NULL,
  short_description TEXT NOT NULL,
  problem_statement TEXT NOT NULL,
  solution TEXT NOT NULL,
  features_json TEXT NOT NULL,
  tech_stack_json TEXT NOT NULL,
  personal_contribution TEXT NOT NULL,
  hardware_details TEXT NULL,
  software_details TEXT NULL,
  team_type VARCHAR(30) NOT NULL DEFAULT 'INDIVIDUAL',
  development_status VARCHAR(30) NOT NULL DEFAULT 'COMPLETED',
  github_url VARCHAR(500) NULL,
  live_demo_url VARCHAR(500) NULL,
  thumbnail_url VARCHAR(500) NULL,
  key_learnings_json TEXT NOT NULL,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_projects_category (category),
  INDEX idx_projects_order (display_order)
) ENGINE=InnoDB;

-- 6. Project Screenshots / Images
CREATE TABLE IF NOT EXISTS project_images (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  project_id BIGINT NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  caption VARCHAR(255) NULL,
  display_order INT NOT NULL DEFAULT 0,
  CONSTRAINT fk_project_images_project
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 7. Experience & Leadership Timeline
CREATE TABLE IF NOT EXISTS experiences (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  organization VARCHAR(180) NOT NULL,
  role_type VARCHAR(40) NOT NULL,
  start_date VARCHAR(40) NULL,
  end_date VARCHAR(40) NULL,
  is_current BOOLEAN NOT NULL DEFAULT FALSE,
  location VARCHAR(120) NULL,
  description TEXT NOT NULL,
  highlights_json TEXT NOT NULL,
  display_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB;

-- 8. Achievements
CREATE TABLE IF NOT EXISTS achievements (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  category VARCHAR(40) NOT NULL,
  issuer VARCHAR(180) NOT NULL,
  achieved_date VARCHAR(60) NULL,
  description TEXT NOT NULL,
  badge_label VARCHAR(80) NULL,
  display_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB;

-- 9. Certificates
CREATE TABLE IF NOT EXISTS certificates (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  issuing_organization VARCHAR(180) NOT NULL,
  issue_date VARCHAR(60) NULL,
  credential_id VARCHAR(120) NULL,
  verification_url VARCHAR(500) NULL,
  asset_url VARCHAR(500) NULL,
  asset_type VARCHAR(20) NOT NULL DEFAULT 'IMAGE',
  description TEXT NULL,
  display_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB;

-- 10. Freelance Services
CREATE TABLE IF NOT EXISTS services (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(160) NOT NULL,
  category VARCHAR(80) NOT NULL,
  description TEXT NOT NULL,
  deliverables_json TEXT NOT NULL,
  technologies_json TEXT NOT NULL,
  pricing_display VARCHAR(100) NOT NULL DEFAULT 'Request a Quote',
  inquiry_cta_label VARCHAR(80) NOT NULL DEFAULT 'Request a Quote',
  active BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB;

-- 11. Blog Posts / Technical Notes
CREATE TABLE IF NOT EXISTS blog_posts (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(160) NOT NULL UNIQUE,
  title VARCHAR(220) NOT NULL,
  excerpt TEXT NOT NULL,
  content LONGTEXT NOT NULL,
  category VARCHAR(40) NOT NULL,
  tags_json TEXT NOT NULL,
  reading_time_minutes INT NOT NULL DEFAULT 4,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  published_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  cover_image_url VARCHAR(500) NULL,
  INDEX idx_blog_published (published, published_at)
) ENGINE=InnoDB;

-- 12. Contact Submissions
CREATE TABLE IF NOT EXISTS contact_messages (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  sender_name VARCHAR(120) NOT NULL,
  sender_email VARCHAR(160) NOT NULL,
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  service_interest VARCHAR(120) NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'NEW',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_contact_status (status, created_at)
) ENGINE=InnoDB;
