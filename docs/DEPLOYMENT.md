# Deployment & Domain Setup Guide

## 1. MySQL Database Setup
1. Provision a MySQL 8.0+ instance (e.g., Railway, Aiven, AWS RDS, or managed VPS).
2. Execute `database/schema.sql` and `database/seed.sql`.
3. Create a dedicated database user with privileges on `jitesh_portfolio`.

## 2. Backend Deployment (Spring Boot)
1. Build the executable JAR:
   ```bash
   cd backend
   mvn clean package -DskipTests
   ```
2. Deploy `target/portfolio-backend-1.0.0.jar` to Render, Railway, Fly.io, or a VPS.
3. Configure environment variables:
   - `SPRING_PROFILES_ACTIVE=prod`
   - `MYSQL_URL`, `MYSQL_USER`, `MYSQL_PASSWORD`
   - `JWT_SECRET` (32+ random characters)
   - `APP_ADMIN_USERNAME`, `APP_ADMIN_EMAIL`, `APP_ADMIN_PASSWORD`
   - `CORS_ALLOWED_ORIGINS=https://your-domain.com`
   - `UPLOAD_PUBLIC_BASE_URL=https://api.your-domain.com`
   - Optional SMTP: `CONTACT_MAIL_ENABLED=true`, `CONTACT_NOTIFICATION_EMAIL`, `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`

## 3. Frontend Deployment (Next.js)
1. Deploy `frontend/` to Vercel (recommended) or any Node.js host.
2. Set environment variables:
   - `NEXT_PUBLIC_SITE_URL=https://your-domain.com`
   - `NEXT_PUBLIC_API_BASE_URL=https://api.your-domain.com`
   - `NEXT_PUBLIC_GITHUB_USERNAME=jiteshkumartech1981-jitu`

## 4. Custom Domain
1. Point your apex/www DNS records (`A` / `CNAME`) to Vercel for the frontend.
2. Point `api.your-domain.com` (`CNAME`) to your Spring Boot host.
3. Update `CORS_ALLOWED_ORIGINS`, `UPLOAD_PUBLIC_BASE_URL`, and `NEXT_PUBLIC_SITE_URL` to use `https://`.
