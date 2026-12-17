# Jitesh Kumar Thakur — Full-Stack Developer Portfolio

A production-ready personal developer portfolio and content management system built for **Jitesh Kumar Thakur** (Aspiring Software Engineer | Full Stack Developer).

## Tech Stack

- **Frontend (`frontend/`)**: Next.js (App Router), React, TypeScript, Tailwind CSS, Lucide Icons
- **Backend (`backend/`)**: Java 21+, Spring Boot 4, Spring Security (JWT + BCrypt), Spring Data JPA, Bean Validation, JavaMailSender
- **Database (`database/`)**: MySQL 8.0+ (with H2 file-backed `dev` profile for zero-setup local testing)

## Project Structure

```text
jitesh-portfolio/
├── backend/                 # Spring Boot REST API + Admin CMS + File Uploads
├── frontend/                # Next.js App Router frontend + Admin Dashboard
├── database/                # MySQL schema.sql and seed.sql
├── docs/                    # API and Deployment documentation
├── .env.example             # Environment variable template
└── README.md
```

## Quick Start (Local Development)

### 1. Start the Spring Boot Backend
Set your local admin credentials in environment variables (never commit secrets):

```powershell
cd backend
$env:APP_ADMIN_USERNAME="jitesh-admin"
$env:APP_ADMIN_EMAIL="your-email@example.com"
$env:APP_ADMIN_PASSWORD="ChooseAStrongPassword123!"
mvn spring-boot:run
```
By default, `SPRING_PROFILES_ACTIVE=dev` uses an embedded H2 database in `backend/data/` and seeds your verified initial portfolio data automatically.

To run against **MySQL**, run `database/schema.sql` and `database/seed.sql` in MySQL, then start with `SPRING_PROFILES_ACTIVE=prod` and set `MYSQL_URL`, `MYSQL_USER`, `MYSQL_PASSWORD`, and `JWT_SECRET` (minimum 32 characters).

### 2. Start the Next.js Frontend

```powershell
cd frontend
npm install
npm run dev
```
Open `http://localhost:3000` for the portfolio and `http://localhost:3000/admin/login` for the Admin CMS.

## Documentation

- [API Documentation](docs/API.md)
- [Deployment & Domain Guide](docs/DEPLOYMENT.md)
