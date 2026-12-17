import type { PortfolioOverview } from "@/types/portfolio";

export const VERIFIED_FALLBACK_PORTFOLIO: PortfolioOverview = {
  profile: {
    id: 1,
    fullName: "Jitesh Kumar Thakur",
    headline: "Aspiring Software Engineer | Full Stack Developer",
    shortIntro:
      "Second-year B.Tech Computer Science & Engineering student building clean, practical web applications and backend systems with Java, Spring Boot, MySQL, and modern TypeScript.",
    biography:
      "I am Jitesh Kumar Thakur, a second-year B.Tech Computer Science and Engineering (CSE) student at Puran Murti Vidyapeeth, affiliated with Deenbandhu Chhotu Ram University of Science and Technology. I focus on strengthening my software engineering fundamentals while building real-world team and individual projects.",
    educationDegree: "B.Tech in Computer Science and Engineering (CSE), Second Year",
    educationInstitution:
      "Puran Murti Vidyapeeth, affiliated with Deenbandhu Chhotu Ram University of Science and Technology",
    educationPeriod: "Second Year (Ongoing)",
    careerInterests: [
      "Software Engineering",
      "Full Stack Development",
      "Backend Development",
      "Web Application Development",
      "Problem Solving",
      "Open Source",
      "Freelancing",
    ],
    developerJourney:
      "My journey started with core programming and problem solving, then expanded into building structured backend APIs with Java and Spring Boot, relational schemas in MySQL, and responsive frontend interfaces.",
    learningGoals:
      "Deepening backend architecture skills in Spring Boot & REST API design, strengthening Data Structures & Algorithms, improving React/Next.js full-stack fluency, and contributing to open-source projects.",
    problemSolvingApproach:
      "Break down ambiguous requirements into clear data models and API contracts, validate edge cases early, write readable and maintainable modules, and test end-to-end user flows.",
    currentlyWorkingOn:
      "Expanding my personal developer portfolio platform and refining full-stack projects with clean documentation and deployment pipelines.",
    email: "jiteshkumar.tech1981@gmail.com",
    phone: "+917079232001",
    location: "Sonipat, Haryana, India",
    profileImageUrl: null,
    resumeUrl: null,
    availableForFreelance: true,
    availabilityLabel: "Open to internships, team collaborations & freelance projects",
  },
  socialLinks: [
    {
      id: 1,
      platform: "GitHub",
      label: "GitHub",
      url: "https://github.com/jiteshkumartech1981-jitu",
      iconKey: "github",
      displayOrder: 1,
      visible: true,
    },
    {
      id: 2,
      platform: "LinkedIn",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/jiteshkumarthakur/",
      iconKey: "linkedin",
      displayOrder: 2,
      visible: true,
    },
    {
      id: 3,
      platform: "Freelancer",
      label: "Freelancer",
      url: null,
      iconKey: "briefcase",
      displayOrder: 3,
      visible: true,
    },
  ],
  skills: [
    { id: 1, name: "Java", category: "PROGRAMMING_LANGUAGES", proficiency: "COMFORTABLE", notes: "Object-oriented design & backend services", displayOrder: 1 },
    { id: 2, name: "SQL", category: "PROGRAMMING_LANGUAGES", proficiency: "COMFORTABLE", notes: "Relational queries & schema design", displayOrder: 2 },
    { id: 3, name: "JavaScript / TypeScript", category: "PROGRAMMING_LANGUAGES", proficiency: "CURRENTLY_LEARNING", notes: "Modern ES & typed frontend apps", displayOrder: 3 },
    { id: 4, name: "Dart", category: "PROGRAMMING_LANGUAGES", proficiency: "FAMILIAR", notes: "Used alongside Flutter in team projects", displayOrder: 4 },
    { id: 5, name: "HTML5 & CSS3", category: "FRONTEND", proficiency: "COMFORTABLE", notes: "Semantic markup & responsive layouts", displayOrder: 5 },
    { id: 6, name: "React / Next.js", category: "FRONTEND", proficiency: "CURRENTLY_LEARNING", notes: "Component architecture & App Router", displayOrder: 6 },
    { id: 7, name: "Tailwind CSS", category: "FRONTEND", proficiency: "CURRENTLY_LEARNING", notes: "Design systems & utility styling", displayOrder: 7 },
    { id: 8, name: "Flutter", category: "FRONTEND", proficiency: "FAMILIAR", notes: "Cross-platform mobile UI in team project", displayOrder: 8 },
    { id: 9, name: "Spring Boot", category: "BACKEND", proficiency: "COMFORTABLE", notes: "REST APIs, validation & security", displayOrder: 9 },
    { id: 10, name: "RESTful API Design", category: "BACKEND", proficiency: "COMFORTABLE", notes: "JSON contracts & status handling", displayOrder: 10 },
    { id: 11, name: "Spring Security", category: "BACKEND", proficiency: "CURRENTLY_LEARNING", notes: "JWT authentication & role-based guards", displayOrder: 11 },
    { id: 12, name: "MySQL", category: "DATABASES", proficiency: "COMFORTABLE", notes: "Relational modeling & JPA integration", displayOrder: 12 },
    { id: 13, name: "Git & GitHub", category: "TOOLS_PLATFORMS", proficiency: "COMFORTABLE", notes: "Branching, PRs & collaboration", displayOrder: 13 },
    { id: 14, name: "Postman", category: "TOOLS_PLATFORMS", proficiency: "COMFORTABLE", notes: "API endpoint testing & collections", displayOrder: 14 },
    { id: 15, name: "Data Structures & Algorithms", category: "OTHER", proficiency: "CURRENTLY_LEARNING", notes: "Problem solving & complexity analysis", displayOrder: 15 },
    { id: 16, name: "IoT Prototyping Concepts", category: "OTHER", proficiency: "FAMILIAR", notes: "Sensor-driven decision workflows", displayOrder: 16 },
  ],
  projects: [
    {
      id: 1,
      slug: "smart-hostel-management-system",
      title: "Smart Hostel Management System",
      category: "FULL_STACK",
      shortDescription:
        "Role-based hostel administration and gate entry/exit tracking system built with Java, Spring Boot, MySQL, and Flutter.",
      problemStatement:
        "Traditional hostel registers rely on manual paper logs for student gate entries and exits, making real-time verification by guards, administrative oversight, and timely parent communication slow and error-prone.",
      solution:
        "Designed a centralized backend and mobile-connected workflow supporting Student, Admin, and Guard roles with structured gate entry/exit tracking, OTP-based password reset, and parent notification support.",
      features: [
        "Role-based workflows for Student, Admin, and Guard",
        "Gate entry and exit tracking logs",
        "OTP-based password reset flow",
        "Parent notification functionality",
        "API endpoints verified via Postman",
      ],
      techStack: ["Java", "Spring Boot", "MySQL", "Flutter (Dart)", "Postman"],
      personalContribution:
        "Editable placeholder: Add your exact personal contribution (e.g., backend REST APIs, database schema, OTP flow, or Flutter screens) via the Admin Dashboard.",
      hardwareDetails: null,
      softwareDetails:
        "Spring Boot REST API with MySQL persistence, Flutter (Dart) mobile interface, and Postman API test collections.",
      teamType: "TEAM",
      developmentStatus: "COMPLETED",
      githubUrl: null,
      liveDemoUrl: null,
      thumbnailUrl: null,
      keyLearnings: [
        "Designing role-separated backend APIs for Student, Admin, and Guard actors",
        "Structuring relational MySQL tables for gate logs and user verification",
        "Testing multi-step flows such as OTP password reset with Postman",
      ],
      images: [],
      featured: true,
      displayOrder: 1,
    },
    {
      id: 2,
      slug: "smart-agriculture-iot-irrigation",
      title: "Smart Agriculture IoT-Based Irrigation System",
      category: "IOT",
      shortDescription:
        "Soil moisture-driven smart irrigation concept recognized with Third Position at Nexgen Expo 2026.",
      problemStatement:
        "Manual irrigation schedules often waste water through over-watering or stress crops through delayed watering because field soil moisture changes dynamically.",
      solution:
        "Built an IoT-based irrigation concept that monitors soil moisture levels and automatically supports irrigation decisions based on real-time moisture thresholds.",
      features: [
        "Soil moisture-based irrigation decision logic",
        "Automated irrigation support driven by sensor thresholds",
        "Team-presented working concept awarded Third Position at Nexgen Expo 2026",
      ],
      techStack: ["IoT Sensors", "Soil Moisture Sensing", "Embedded Control Logic"],
      personalContribution:
        "Editable placeholder: Enter your exact personal contribution to the team project via the Admin Dashboard.",
      hardwareDetails:
        "Editable placeholder: Add the microcontroller, soil moisture sensor, relay, and water pump hardware details.",
      softwareDetails:
        "Editable placeholder: Add firmware/control logic and monitoring software details.",
      teamType: "TEAM",
      developmentStatus: "PROTOTYPE",
      githubUrl: null,
      liveDemoUrl: null,
      thumbnailUrl: null,
      keyLearnings: [
        "Translating physical sensor thresholds into deterministic irrigation decisions",
        "Collaborating in a multidisciplinary team for live expo demonstration",
        "Communicating technical trade-offs clearly to judges at Nexgen Expo 2026",
      ],
      images: [],
      featured: true,
      displayOrder: 2,
    },
    {
      id: 3,
      slug: "personal-developer-portfolio",
      title: "Personal Developer Portfolio",
      category: "FULL_STACK",
      shortDescription:
        "Full-stack personal developer portfolio and content management system built with Next.js, TypeScript, Tailwind CSS, Spring Boot, and MySQL.",
      problemStatement:
        "Maintaining a single, accurate developer presence across LinkedIn, GitHub, Freelancer, and internship applications requires updating projects, skills, certificates, and notes without redeploying static code.",
      solution:
        "Engineered a full-stack portfolio combining a fast, accessible Next.js frontend (with dark/light mode, GitHub integration, and SEO metadata) and a Spring Boot + MySQL backend with a secure Admin Dashboard.",
      features: [
        "Dynamic projects, skills, experience, achievements, services, and blog CRUD",
        "Secure JWT-protected Admin Dashboard with file uploads",
        "Public GitHub repository integration with graceful fallback",
        "Contact form with validation, spam protection, and optional SMTP alerts",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Java", "Spring Boot", "MySQL"],
      personalContribution:
        "Designed and built the full-stack architecture, UI design system, database schema, REST API, and admin content management workflow.",
      hardwareDetails: null,
      softwareDetails:
        "Next.js App Router frontend communicating with a Spring Boot REST API backed by MySQL.",
      teamType: "INDIVIDUAL",
      developmentStatus: "IN_PROGRESS",
      githubUrl: null,
      liveDemoUrl: null,
      thumbnailUrl: null,
      keyLearnings: [
        "Structuring clean DTOs and validation boundaries between Next.js and Spring Boot",
        "Implementing accessible dark/light theming without layout shift",
        "Securing admin mutations and file uploads cleanly",
      ],
      images: [],
      featured: true,
      displayOrder: 3,
    },
  ],
  experiences: [
    {
      id: 1,
      title: "Team Contributor — Smart Hostel Management System",
      organization: "Academic / Team Engineering Project",
      roleType: "TEAM_PROJECT",
      startDate: "2026",
      endDate: "2026",
      current: false,
      location: "Puran Murti Vidyapeeth",
      description:
        "Collaborated in a team to build a multi-role hostel management system covering Student, Admin, and Guard workflows with Java, Spring Boot, MySQL, Flutter (Dart), and Postman.",
      highlights: [
        "Built within a multi-role system architecture (Student, Admin, Guard)",
        "Supported gate entry/exit tracking, OTP password reset, and parent notifications",
        "Editable via Admin Dashboard to reflect exact personal responsibilities",
      ],
      displayOrder: 1,
    },
    {
      id: 2,
      title: "Team Member — Nexgen Expo 2026 Project",
      organization: "Nexgen Expo 2026",
      roleType: "EVENT",
      startDate: "2026",
      endDate: "2026",
      current: false,
      location: null,
      description:
        "Presented the Smart Agriculture IoT-Based Irrigation System in a team showcase and earned Third Position.",
      highlights: [
        "Demonstrated soil moisture-based automated irrigation decision logic",
        "Awarded Third Position at Nexgen Expo 2026",
      ],
      displayOrder: 2,
    },
  ],
  achievements: [
    {
      id: 1,
      title: "Nexgen Expo 2026 — Third Position",
      category: "COMPETITION",
      issuer: "Nexgen Expo 2026",
      achievedDate: "2026",
      description:
        "Secured Third Position as part of the team presenting the Smart Agriculture IoT-Based Irrigation System, demonstrating automated irrigation decision support driven by soil moisture readings.",
      badgeLabel: "3rd Place",
      displayOrder: 1,
    },
  ],
  certificates: [],
  services: [
    {
      id: 1,
      title: "Basic Responsive Website Development",
      category: "Web Development",
      description:
        "Clean, mobile-first static or dynamic websites tailored for individuals, students, or small projects with strong accessibility and clear structure.",
      deliverables: [
        "Responsive desktop, tablet, and mobile layouts",
        "Semantic HTML & SEO metadata",
        "Clean source code & deployment guidance",
      ],
      technologies: ["HTML5", "CSS3", "Tailwind CSS", "Next.js"],
      pricingDisplay: "Request a Quote",
      inquiryCtaLabel: "Request a Quote",
      active: true,
      displayOrder: 1,
    },
    {
      id: 2,
      title: "Frontend Development",
      category: "Frontend",
      description:
        "Component-driven user interfaces built with React, Next.js, and TypeScript, focusing on readability, clean state handling, and responsive interactions.",
      deliverables: [
        "Reusable UI components",
        "Dark/light theme support",
        "API integration & loading/error states",
      ],
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      pricingDisplay: "Request a Quote",
      inquiryCtaLabel: "Request a Quote",
      active: true,
      displayOrder: 2,
    },
    {
      id: 3,
      title: "Portfolio Website Development",
      category: "Portfolio",
      description:
        "Custom personal portfolio websites for students, developers, and creators looking to present projects, skills, and contact channels professionally.",
      deliverables: [
        "Custom layout & project showcase pages",
        "Resume link & social integrations",
        "Contact form integration",
      ],
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
      pricingDisplay: "Request a Quote",
      inquiryCtaLabel: "Request a Quote",
      active: true,
      displayOrder: 3,
    },
    {
      id: 4,
      title: "Basic Backend API Development",
      category: "Backend",
      description:
        "Structured RESTful APIs built with Java and Spring Boot featuring input validation, clean error responses, and organized controller-service layers.",
      deliverables: [
        "REST endpoints with JSON DTOs",
        "Input validation & exception handling",
        "Postman collection for testing",
      ],
      technologies: ["Java", "Spring Boot", "Postman"],
      pricingDisplay: "Request a Quote",
      inquiryCtaLabel: "Request a Quote",
      active: true,
      displayOrder: 4,
    },
    {
      id: 5,
      title: "Database Integration",
      category: "Database",
      description:
        "Relational schema design and backend integration with MySQL and Spring Data JPA for reliable persistence and structured queries.",
      deliverables: [
        "Normalized MySQL schema",
        "JPA entity & repository mapping",
        "Seed & migration SQL scripts",
      ],
      technologies: ["MySQL", "Spring Data JPA", "SQL"],
      pricingDisplay: "Request a Quote",
      inquiryCtaLabel: "Request a Quote",
      active: true,
      displayOrder: 5,
    },
    {
      id: 6,
      title: "Website Bug Fixing",
      category: "Maintenance",
      description:
        "Diagnosing and resolving layout issues, broken form validations, responsive glitches, or API integration bugs in existing web projects.",
      deliverables: [
        "Root-cause diagnosis",
        "Clean targeted fix",
        "Verification across breakpoints",
      ],
      technologies: ["HTML/CSS", "JavaScript", "React", "Java"],
      pricingDisplay: "Request a Quote",
      inquiryCtaLabel: "Request a Quote",
      active: true,
      displayOrder: 6,
    },
  ],
  recentPosts: [
    {
      id: 1,
      slug: "structuring-role-based-apis-in-spring-boot",
      title: "Structuring Role-Based REST APIs in Spring Boot for Multi-Actor Systems",
      excerpt:
        "Notes from building multi-role workflows like Student, Admin, and Guard in a Smart Hostel Management System with Spring Boot and MySQL.",
      content: `## Why Clear Role Boundaries Matter

When designing a system with distinct actors—such as **Students**, **Guards**, and **Admins** in a hostel management platform—mixing permissions inside ad-hoc endpoints quickly becomes fragile.

### Practical Lessons

1. **Model explicit roles and action boundaries**: Separate what a student can request (viewing their own pass/log status or triggering an OTP reset) from what a guard logs (gate entry/exit timestamps) and what an admin manages.
2. **Keep DTOs focused**: Never expose database entities directly; use dedicated request and response records so validation annotations stay explicit.
3. **Verify flows early in Postman**: Testing error states (expired OTP, unauthorized role, missing fields) alongside happy paths saves hours when integrating mobile or web clients.

*This note is editable and extensible directly from the portfolio Admin Dashboard.*`,
      category: "DEV_NOTES",
      tags: ["Java", "Spring Boot", "REST API", "MySQL"],
      readingTimeMinutes: 3,
      published: true,
      publishedAt: "2026-10-01T10:00:00Z",
    },
    {
      id: 2,
      slug: "sensor-thresholds-to-decisions-iot-irrigation",
      title: "From Soil Moisture Readings to Practical Irrigation Decisions",
      excerpt:
        "Reflections from building our Nexgen Expo 2026 Smart Agriculture IoT-Based Irrigation System as a second-year engineering team.",
      content: `## Turning Raw Sensor Data into Reliable Actions

During **Nexgen Expo 2026**, our team worked on an IoT-based irrigation concept centered on soil moisture sensing.

### Key Engineering Takeaways

- **Threshold stability matters**: Raw readings fluctuate, so establishing sensible moisture ranges prevents rapid pump toggling.
- **Simplicity aids reliability**: A clear, explainable decision loop is easier to debug during live demonstrations and easier for end users to trust.
- **Team communication**: Translating hardware behavior into clear problem/solution storytelling helped us earn **Third Position** at the expo.

*Edit or expand this article anytime from the Admin Dashboard.*`,
      category: "LEARNING",
      tags: ["IoT", "Team Project", "Nexgen Expo 2026"],
      readingTimeMinutes: 3,
      published: true,
      publishedAt: "2026-11-10T10:00:00Z",
    },
  ],
};
