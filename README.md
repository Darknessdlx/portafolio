# Bryan Benitez — Full-Stack & AI Software Engineer Portfolio

Bilingual (**ES / EN**) developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript strict**, **Tailwind CSS v4**, **shadcn/ui**, **Three.js / React Three Fiber**, **Motion**, and **Lenis**, engineered for static edge delivery on **Cloudflare Pages** with a **Cloudflare Pages Function** (`functions/api/contact.ts`) powered by **Resend**.

## Highlights

- **Interactive 3D Obsidian Centerpiece & Editorial Hero:** Real-time Three.js / R3F sculpture with specular indigo rim lighting, damped cursor parallax, automatic pause on background tabs, and CSS/SVG fallback for reduced-motion or non-WebGL environments.
- **3-Column Spatial Workspace Menu:** High-contrast inverse navigation with dynamic live preview cards, 5 flagship project pills, and dismissible recruiter signal cards.
- **5 Deep Engineering Case Studies (`/work/[slug]`):**
  1. **DocOps Copilot** — *Top 30 Hackathon Código Facilito Powered by AWS* (11 AWS services, SHA-256 cache `<400ms`, 231 Vitest tests)
  2. **Kick System Ecosystem** — Commercial offline Taekwondo desktop suite (Tauri v2, Rust, SQLite WAL, 250 Hz controller polling, Ed25519 licensing) + Expo mobile app + Next.js web
  3. **Enterprise Operations & CMMS Platform (BPT)** — Multi-department Area Module Registry, `VEN-02` quality release, `MTO-01` CMMS maintenance with 4 digital signatures & intranet deployment
  4. **Dojang Control** — Multi-tenant Taekwondo academy SaaS (Next.js, Supabase, Stripe, Upstash Redis, QR check-in)
  5. **Silbato Pro** — Offline sports electric whistle PWA (real-time Web Audio API synthesis, Docker, Google Cloud Run)
- **Collapsible Foundations Archive:** Quiosco POS, UpTask, Teslo Shop, DevTree, AI/Deep Learning (Hybridge), and Java/Spring Boot.
- **ATS Bilingual Printable Resume (`/cv`):** Synchronized single-source ES/EN CV optimized for clean `@media print` PDF export.
- **Edge Contact API (`/api/contact`):** Zod validation + honeypot spam protection + Resend REST API on Cloudflare Pages Functions.

## Local Development

```bash
pnpm install
pnpm dev
```

### Quality & Production Build

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Cloudflare Pages Deployment

- **Build command:** `pnpm build`
- **Build output directory:** `out`
- **Environment variables:** see [`.env.example`](./.env.example) (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`)
