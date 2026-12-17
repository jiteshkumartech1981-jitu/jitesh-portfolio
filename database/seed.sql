-- ============================================================================
-- Seed Data for Jitesh Kumar Thakur's Developer Portfolio (Verified Initial Content)
-- Note: Admin user is NOT seeded here to avoid hardcoded credentials in SQL.
-- Configure APP_ADMIN_USERNAME, APP_ADMIN_EMAIL, and APP_ADMIN_PASSWORD in env.
-- ============================================================================

USE jitesh_portfolio;

INSERT INTO profiles (
  id, full_name, headline, short_intro, biography,
  education_degree, education_institution, education_period,
  career_interests_json, developer_journey, learning_goals,
  problem_solving_approach, currently_working_on,
  email, phone, location, profile_image_url, resume_url,
  available_for_freelance, availability_label
) VALUES (
  1,
  'Jitesh Kumar Thakur',
  'Aspiring Software Engineer | Full Stack Developer',
  'Second-year B.Tech Computer Science & Engineering student building clean, practical web applications and backend systems with Java, Spring Boot, MySQL, and modern TypeScript.',
  'I am Jitesh Kumar Thakur, a second-year B.Tech Computer Science and Engineering (CSE) student at Puran Murti Vidyapeeth, affiliated with Deenbandhu Chhotu Ram University of Science and Technology. I focus on strengthening my engineering fundamentals while building real-world team and individual software projects.',
  'B.Tech in Computer Science and Engineering (CSE), Second Year',
  'Puran Murti Vidyapeeth, affiliated with Deenbandhu Chhotu Ram University of Science and Technology',
  'Second Year (Ongoing)',
  '["Software Engineering","Full Stack Development","Backend Development","Web Application Development","Problem Solving","Open Source","Freelancing"]',
  'My journey started with core programming and problem solving, then expanded into building structured backend APIs with Java and Spring Boot, relational schemas in MySQL, and responsive frontend interfaces.',
  'Deepening backend architecture skills in Spring Boot & REST API design, strengthening Data Structures & Algorithms, improving React/Next.js full-stack fluency, and contributing to open-source projects.',
  'Break down ambiguous requirements into clear data models and API contracts, validate edge cases early, write readable and maintainable modules, and test end-to-end user flows.',
  'Expanding my personal developer portfolio platform and refining full-stack projects with clean documentation and deployment pipelines.',
  NULL,
  NULL,
  NULL,
  NULL,
  NULL,
  TRUE,
  'Open to internships, team collaborations & freelance projects'
) ON DUPLICATE KEY UPDATE full_name = VALUES(full_name);

INSERT INTO social_links (id, platform, label, url, icon_key, display_order, visible) VALUES
  (1, 'GitHub', 'GitHub', 'https://github.com/jiteshkumartech1981-jitu', 'github', 1, TRUE),
  (2, 'LinkedIn', 'LinkedIn', 'https://www.linkedin.com/in/jiteshkumarthakur/', 'linkedin', 2, TRUE),
  (3, 'Freelancer', 'Freelancer', NULL, 'briefcase', 3, TRUE)
ON DUPLICATE KEY UPDATE url = VALUES(url);

INSERT INTO skills (id, name, category, proficiency, notes, display_order) VALUES
  (1, 'Java', 'PROGRAMMING_LANGUAGES', 'COMFORTABLE', 'Object-oriented design & backend services', 1),
  (2, 'SQL', 'PROGRAMMING_LANGUAGES', 'COMFORTABLE', 'Relational queries & schema design', 2),
  (3, 'JavaScript / TypeScript', 'PROGRAMMING_LANGUAGES', 'CURRENTLY_LEARNING', 'Modern ES & typed frontend apps', 3),
  (4, 'Dart', 'PROGRAMMING_LANGUAGES', 'FAMILIAR', 'Used alongside Flutter in team projects', 4),
  (5, 'HTML5 & CSS3', 'FRONTEND', 'COMFORTABLE', 'Semantic markup & responsive layouts', 5),
  (6, 'React / Next.js', 'FRONTEND', 'CURRENTLY_LEARNING', 'Component architecture & App Router', 6),
  (7, 'Tailwind CSS', 'FRONTEND', 'CURRENTLY_LEARNING', 'Design systems & utility styling', 7),
  (8, 'Flutter', 'FRONTEND', 'FAMILIAR', 'Cross-platform mobile UI in team project', 8),
  (9, 'Spring Boot', 'BACKEND', 'COMFORTABLE', 'REST APIs, validation & security', 9),
  (10, 'RESTful API Design', 'BACKEND', 'COMFORTABLE', 'JSON contracts & status handling', 10),
  (11, 'Spring Security', 'BACKEND', 'CURRENTLY_LEARNING', 'JWT authentication & role-based guards', 11),
  (12, 'MySQL', 'DATABASES', 'COMFORTABLE', 'Relational modeling & JPA integration', 12),
  (13, 'Git & GitHub', 'TOOLS_PLATFORMS', 'COMFORTABLE', 'Branching, PRs & collaboration', 13),
  (14, 'Postman', 'TOOLS_PLATFORMS', 'COMFORTABLE', 'API endpoint testing & collections', 14),
  (15, 'Data Structures & Algorithms', 'OTHER', 'CURRENTLY_LEARNING', 'Problem solving & complexity analysis', 15),
  (16, 'IoT Prototyping Concepts', 'OTHER', 'FAMILIAR', 'Sensor-driven decision workflows', 16)
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO projects (
  id, slug, title, category, short_description, problem_statement, solution,
  features_json, tech_stack_json, personal_contribution, hardware_details, software_details,
  team_type, development_status, github_url, live_demo_url, thumbnail_url, key_learnings_json,
  featured, display_order
) VALUES
(
  1,
  'smart-hostel-management-system',
  'Smart Hostel Management System',
  'FULL_STACK',
  'Role-based hostel administration and gate entry/exit tracking system built with Java, Spring Boot, MySQL, and Flutter.',
  'Traditional hostel registers rely on manual paper logs for student gate entries and exits, making real-time verification by guards, administrative oversight, and timely parent communication slow and error-prone.',
  'Designed a centralized backend and mobile-connected workflow supporting Student, Admin, and Guard roles with structured gate entry/exit tracking, OTP-based password reset, and parent notification support.',
  '["Role-based workflows for Student, Admin, and Guard","Gate entry and exit tracking logs","OTP-based password reset flow","Parent notification functionality","API endpoints tested via Postman"]',
  '["Java","Spring Boot","MySQL","Flutter (Dart)","Postman"]',
  'Editable placeholder: Add your exact personal contribution here (e.g., backend REST endpoints, MySQL schema design, authentication/OTP flow, or Flutter integration) via the Admin Dashboard.',
  NULL,
  'Spring Boot REST backend connected to MySQL, Flutter (Dart) client interface, and Postman API verification.',
  'TEAM',
  'COMPLETED',
  NULL,
  NULL,
  NULL,
  '["Designing role-separated backend APIs for Student, Admin, and Guard actors","Structuring relational MySQL tables for gate logs and user verification","Testing multi-step flows such as OTP password reset with Postman"]',
  TRUE,
  1
),
(
  2,
  'smart-agriculture-iot-irrigation',
  'Smart Agriculture IoT-Based Irrigation System',
  'IOT',
  'Soil moisture-driven smart irrigation concept recognized with Third Position at Nexgen Expo 2026.',
  'Manual irrigation schedules often waste water through over-watering or stress crops through delayed watering because field soil moisture changes dynamically.',
  'Built an IoT-based irrigation concept that monitors soil moisture levels and automatically supports irrigation decisions based on real-time moisture thresholds.',
  '["Soil moisture-based irrigation decision logic","Automated irrigation support based on threshold readings","Team-presented working concept at Nexgen Expo 2026"]',
  '["IoT Sensors","Soil Moisture Sensing","Embedded Control Logic"]',
  'Editable placeholder: Add your exact personal contribution to the hardware setup, decision logic, or presentation via the Admin Dashboard.',
  'Editable placeholder: Document the exact microcontroller, soil moisture sensor, relay, and pump components used by your team.',
  'Editable placeholder: Document the threshold logic, firmware language, and monitoring software if applicable.',
  'TEAM',
  'PROTOTYPE',
  NULL,
  NULL,
  NULL,
  '["Translating physical sensor thresholds into deterministic control decisions","Collaborating in a multidisciplinary team for live expo demonstration","Communicating technical trade-offs clearly to judges at Nexgen Expo 2026"]',
  TRUE,
  2
),
(
  3,
  'personal-developer-portfolio',
  'Personal Developer Portfolio',
  'FULL_STACK',
  'Full-stack personal developer portfolio and content management system built with Next.js, TypeScript, Tailwind CSS, Spring Boot, and MySQL.',
  'Maintaining a single, accurate developer presence across LinkedIn, GitHub, Freelancer, and internship applications requires updating projects, skills, certificates, and notes without redeploying static code.',
  'Engineered a full-stack portfolio combining a fast, accessible Next.js frontend (with dark/light mode, GitHub integration, and SEO metadata) and a Spring Boot + MySQL backend with a secure Admin Dashboard.',
  '["Dynamic projects, skills, experience, achievements, services, and blog CRUD","Secure JWT-protected Admin Dashboard with file uploads","Public GitHub repository integration with graceful fallback","Contact form with server-side validation, spam protection, and optional SMTP alerts"]',
  '["Next.js","TypeScript","Tailwind CSS","Java","Spring Boot","MySQL"]',
  'Designed and built the full-stack architecture, UI design system, database schema, REST API, and admin content management workflow.',
  NULL,
  'Next.js App Router frontend communicating with a Spring Boot REST API backed by MySQL.',
  'INDIVIDUAL',
  'IN_PROGRESS',
  NULL,
  NULL,
  NULL,
  '["Structuring clean DTOs and validation boundaries between Next.js and Spring Boot","Implementing accessible dark/light theming without layout shift","Securing admin mutations and file uploads cleanly"]',
  TRUE,
  3
) ON DUPLICATE KEY UPDATE title = VALUES(title);

INSERT INTO experiences (id, title, organization, role_type, start_date, end_date, is_current, location, description, highlights_json, display_order) VALUES
  (
    1,
    'Team Contributor — Smart Hostel Management System',
    'Academic / Team Engineering Project',
    'TEAM_PROJECT',
    '2026',
    '2026',
    FALSE,
    'Puran Murti Vidyapeeth',
    'Collaborated in a team to build a multi-role hostel management system covering Student, Admin, and Guard workflows with Java, Spring Boot, MySQL, Flutter (Dart), and Postman.',
    '["Built within a multi-role system architecture (Student, Admin, Guard)","Supported gate entry/exit tracking, OTP password reset, and parent notifications","Editable via Admin Dashboard to reflect exact personal responsibilities"]',
    1
  ),
  (
    2,
    'Team Member — Nexgen Expo 2026 Project',
    'Nexgen Expo 2026',
    'EVENT',
    '2026',
    '2026',
    FALSE,
    NULL,
    'Presented the Smart Agriculture IoT-Based Irrigation System in a team showcase and earned Third Position.',
    '["Demonstrated soil moisture-based automated irrigation decision logic","Awarded Third Position at Nexgen Expo 2026"]',
    2
  )
ON DUPLICATE KEY UPDATE title = VALUES(title);

INSERT INTO achievements (id, title, category, issuer, achieved_date, description, badge_label, display_order) VALUES
  (
    1,
    'Nexgen Expo 2026 — Third Position',
    'COMPETITION',
    'Nexgen Expo 2026',
    '2026',
    'Secured Third Position as part of the team presenting the Smart Agriculture IoT-Based Irrigation System, demonstrating automated irrigation decision support driven by soil moisture readings.',
    '3rd Place',
    1
  )
ON DUPLICATE KEY UPDATE title = VALUES(title);

INSERT INTO services (id, title, category, description, deliverables_json, technologies_json, pricing_display, inquiry_cta_label, active, display_order) VALUES
  (1, 'Basic Responsive Website Development', 'Web Development', 'Clean, mobile-first static or dynamic websites tailored for individuals, students, or small projects with strong accessibility and clear structure.', '["Responsive desktop, tablet, and mobile layouts","Semantic HTML & SEO metadata","Clean source code & deployment guidance"]', '["HTML5","CSS3","Tailwind CSS","Next.js"]', 'Request a Quote', 'Request a Quote', TRUE, 1),
  (2, 'Frontend Development', 'Frontend', 'Component-driven user interfaces built with React, Next.js, and TypeScript, focusing on readability, clean state handling, and responsive interactions.', '["Reusable UI components","Dark/light theme support","API integration & loading/error states"]', '["React","Next.js","TypeScript","Tailwind CSS"]', 'Request a Quote', 'Request a Quote', TRUE, 2),
  (3, 'Portfolio Website Development', 'Portfolio', 'Custom personal portfolio websites for students, developers, and creators looking to present projects, skills, and contact channels professionally.', '["Custom layout & project showcase pages","Resume link & social integrations","Contact form integration"]', '["Next.js","TypeScript","Tailwind CSS"]', 'Request a Quote', 'Request a Quote', TRUE, 3),
  (4, 'Basic Backend API Development', 'Backend', 'Structured RESTful APIs built with Java and Spring Boot featuring input validation, clean error responses, and organized controller-service layers.', '["REST endpoints with JSON DTOs","Input validation & exception handling","Postman collection for testing"]', '["Java","Spring Boot","Postman"]', 'Request a Quote', 'Request a Quote', TRUE, 4),
  (5, 'Database Integration', 'Database', 'Relational schema design and backend integration with MySQL and Spring Data JPA for reliable persistence and structured queries.', '["Normalized MySQL schema","JPA entity & repository mapping","Seed & migration SQL scripts"]', '["MySQL","Spring Data JPA","SQL"]', 'Request a Quote', 'Request a Quote', TRUE, 5),
  (6, 'Website Bug Fixing', 'Maintenance', 'Diagnosing and resolving layout issues, broken form validations, responsive glitches, or API integration bugs in existing web projects.', '["Root-cause diagnosis","Clean targeted fix","Verification across breakpoints"]', '["HTML/CSS","JavaScript","React","Java"]', 'Request a Quote', 'Request a Quote', TRUE, 6)
ON DUPLICATE KEY UPDATE title = VALUES(title);

INSERT INTO blog_posts (id, slug, title, excerpt, content, category, tags_json, reading_time_minutes, published, published_at) VALUES
  (
    1,
    'structuring-role-based-apis-in-spring-boot',
    'Structuring Role-Based REST APIs in Spring Boot for Multi-Actor Systems',
    'Notes from building multi-role workflows like Student, Admin, and Guard in a Smart Hostel Management System with Spring Boot and MySQL.',
    '## Why Clear Role Boundaries Matter\n\nWhen designing a system with distinct actors—such as **Students**, **Guards**, and **Admins** in a hostel management platform—mixing permissions inside ad-hoc endpoints quickly becomes fragile.\n\n### Practical Lessons\n\n1. **Model explicit roles and action boundaries**: Separate what a student can request (viewing their own pass/log status or triggering an OTP reset) from what a guard logs (gate entry/exit timestamps) and what an admin manages.\n2. **Keep DTOs focused**: Never expose database entities directly; use dedicated request and response records so validation annotations stay explicit.\n3. **Verify flows early in Postman**: Testing error states (expired OTP, unauthorized role, missing fields) alongside happy paths saves hours when integrating mobile or web clients.\n\n*This note is editable and extensible directly from the portfolio Admin Dashboard.*',
    'DEV_NOTES',
    '["Java","Spring Boot","REST API","MySQL"]',
    3,
    TRUE,
    CURRENT_TIMESTAMP
  ),
  (
    2,
    'sensor-thresholds-to-decisions-iot-irrigation',
    'From Soil Moisture Readings to Practical Irrigation Decisions',
    'Reflections from building our Nexgen Expo 2026 Smart Agriculture IoT-Based Irrigation System as a second-year engineering team.',
    '## Turning Raw Sensor Data into Reliable Actions\n\nDuring **Nexgen Expo 2026**, our team worked on an IoT-based irrigation concept centered on soil moisture sensing.\n\n### Key Engineering Takeaways\n\n- **Threshold stability matters**: Raw readings fluctuate, so establishing sensible moisture ranges prevents rapid pump toggling.\n- **Simplicity aids reliability**: A clear, explainable decision loop is easier to debug during live demonstrations and easier for end users to trust.\n- **Team communication**: Translating hardware behavior into clear problem/solution storytelling helped us earn **Third Position** at the expo.\n\n*Edit or expand this article anytime from the Admin Dashboard.*',
    'LEARNING',
    '["IoT","Team Project","Nexgen Expo 2026"]',
    3,
    TRUE,
    CURRENT_TIMESTAMP
  )
ON DUPLICATE KEY UPDATE title = VALUES(title);
