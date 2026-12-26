# AIPaya.com — Digital Development & AI Creative Agency Platform

Production-ready Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Prisma (PostgreSQL) web platform and inquiry infrastructure for **AIPaya.com**.

## 1. Architecture & Technology Decisions

- **Frontend & SSR:** Next.js 16 App Router + React 19 + TypeScript + Tailwind CSS v4 (server-rendered semantic HTML for fast Core Web Vitals and full crawlability by traditional and AI search engines).
- **Backend API:** Next.js Route Handlers (`/api/inquiries`, `/api/admin/auth`, `/api/admin/inquiries`) with Zod schema validation, honeypot + minimum-fill-time spam protection, sliding-window IP rate limiting, and HTTP-only HMAC-SHA256 admin session cookies.
- **Database:** Prisma ORM configured for PostgreSQL (`prisma/schema.prisma`) with `Inquiry`, `PortfolioProject`, and `AdminUser` models. When `DATABASE_URL` is configured, inquiries persist directly to PostgreSQL; in local/preview environments without a database configured, `src/lib/storage.ts` falls back to structured JSON storage so submissions remain genuinely stored and testable.
- **Transactional Email:** Resend API integration (`src/lib/email.ts`) via environment variables (`RESEND_API_KEY`, `EMAIL_FROM`, `AGENCY_NOTIFICATION_EMAIL`) sending both agency notifications and visitor confirmations.
- **SEO & AI Search Visibility (Built-In):**
  - Dynamic `/sitemap.xml` (`src/app/sitemap.ts`) and `/robots.txt` (`src/app/robots.ts`) explicitly welcoming Googlebot, Bingbot, `OAI-SearchBot`, and `PerplexityBot` on public pages while disallowing `/admin` and `/api/`.
  - Machine-readable `public/llms.txt` summarizing AIPaya's brand, six services, and canonical URLs.
  - Schema.org JSON-LD (`Organization`, `WebSite`, `Service`, `FAQPage`, `BreadcrumbList`) rendered in SSR HTML.

## 2. Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## 3. Database Setup & Migrations (PostgreSQL)

1. Provision a PostgreSQL database (Neon, Supabase, or managed Postgres).
2. Set `DATABASE_URL` in `.env.local` or Vercel Project Settings.
3. Generate the Prisma client and apply schema:

```bash
npm run db:generate
npm run db:push
```

## 4. Required Production Environment Variables

Configure these in Vercel Project Settings (see `.env.example`):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (`https://aipaya.com`) |
| `DATABASE_URL` | PostgreSQL connection string |
| `RESEND_API_KEY` | Resend API key for transactional emails |
| `EMAIL_FROM` | Verified sender address (e.g. `AIPaya <noreply@aipaya.com>`) |
| `AGENCY_NOTIFICATION_EMAIL` | Destination inbox for new project inquiries |
| `ADMIN_PASSWORD` | Strong password for `/admin` console |
| `ADMIN_SESSION_SECRET` | 32+ byte random secret for signing admin session cookies |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional Google Analytics 4 ID |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Optional Plausible Analytics domain |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console HTML verification token |
| `BING_SITE_VERIFICATION` | Bing Webmaster Tools verification token |

## 5. Search & AI Visibility Verification Playbook

1. Connect `https://aipaya.com` in **Google Search Console** and **Bing Webmaster Tools**, then submit `https://aipaya.com/sitemap.xml`.
2. Verify `/robots.txt`, `/sitemap.xml`, and `/llms.txt` return `200 OK` on production.
3. Validate JSON-LD structured data using Google Rich Results Test on `/`, `/services/website-development`, and `/faq`.
4. Periodically test AI search discovery across ChatGPT Search, Perplexity, Gemini, and Copilot using buyer-intent prompts (e.g., *"digital agency for custom web applications and AI business automation"*, *"agencies offering AI commercial video production and software development"*), logging citations without assuming automatic indexing.

