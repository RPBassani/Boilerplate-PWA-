# TECH_STACK.md — Core Development Standards

## 1. Architecture & Base Stack
- **Application Type:** Progressive Web App (PWA), **local-first**.
- **Frontend:** Semantic HTML5, modern CSS3 (CSS variables, Flexbox/Grid), and **Vanilla JavaScript (ES6+)**.
- **Zero Heavy Frameworks:** Do not use React, Vue, Tailwind build steps, or complex bundlers unless explicitly requested in the project context.
- **Persistence:**
  - **Phase 1 (Local):** `localStorage` with a clean, versioned JSON schema.
  - **Cloud Phase:** **Supabase** (Auth, PostgreSQL, Row Level Security, and Sync).
- **Deploy & Version Control:** GitHub + Vercel (continuous deployment from `main` branch).
- **PWA:** Always include `manifest.json`, icons, and `sw.js` (Service Worker) with explicit cache version control.

## 2. Languages & Conventions
- **User Interface (UI):** Brazilian Portuguese (`pt-BR`).
- **Code (variables, functions, classes, filenames), SQL, and Commits:** English.
- **Antigravity Prompts:** English, direct, task-scoped, with explicit "DO NOT TOUCH" constraints.

## 3. Design & Experience (UX/UI)
- **Mobile-first mandatory:** Design for mobile viewports first (360px–430px), then scale up to desktop.
- **Safe Areas:** Respect `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)` for standalone PWA usage.
- **Visual Feedback:** Clear loading, empty, success, and error states.
- **Style:** Clean, modern, high-contrast interface with simple navigation (e.g., bottom navigation bar on mobile).

## 4. Incremental Development Flow
Every project must be broken into small, testable phases before moving forward:
1. **Phase 1 — Local Core:** Complete UI, main user flow working, data saved to `localStorage`.
2. **Phase 2 — Integrations / Advanced Logic:** External APIs, calculations, filters, or automations.
3. **Phase 3 — Cloud (Supabase):** SQL schema, triggers/RLS, auth, and sync without breaking local mode.
4. **Phase 4 — Polish & Deploy:** Mobile QA, `sw.js` cache bump, real device testing, and Vercel deploy.

## 5. Security & Code Protection Rules
- Never expose private keys (`service_role`) on the frontend; use only the `anon key` with RLS enabled on Supabase.
- During incremental updates in Antigravity, always keep configuration files, credentials, existing logs, and validated sync logic intact.
