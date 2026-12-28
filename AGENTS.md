# AGENTS.md — Jabr Website Engineering Constitution

> **Purpose:** Master architectural contract for the official **Jabr (جَبْر)** product website (`jabr-website`). Designed as a zero-upgrade, zero-runtime static web platform hosted on **Cloudflare Pages**.

---

## 1. Non-Negotiable Architecture Rules

1. **Zero-Runtime Static Output:**
   - Astro MUST stay in `output: 'static'` mode. Never introduce SSR databases, CMS lock-in, or unnecessary client-side hydration frameworks.
   - Deployed output (`dist/`) must be pure HTML5, CSS3, self-hosted assets, and minimal progressive Vanilla ES Modules.
2. **Privacy Parity with Jabr Android (`com.jabr.app`):**
   - **Zero** third-party trackers, Google Analytics, Meta Pixels, cookies, or external font CDNs (no `fonts.googleapis.com`).
   - All fonts, brand SVGs, and screenshots are self-hosted from `public/`.
3. **RTL-First & Logical CSS Only:**
   - Never use physical directional CSS (`left`, `right`, `margin-left`, `padding-right`, `text-align: left`).
   - Always use CSS Logical Properties (`inline-start`, `inline-end`, `margin-inline`, `padding-inline`, `inset-inline-start`, `border-start-start-radius`).
4. **Zero Hardcoded UI Copy:**
   - Every visible string lives in `src/i18n/<locale>.json` or `src/content/<collection>/<locale>/`.
   - Maintain 100% key parity across all registered locales (`npm run check:i18n`).
5. **Modern Web Standards & Accessibility:**
   - Follow native HTML semantics (`<header>`, `<nav>`, `<main>`, `<footer>`, `<details>/<summary>`, `popover="auto"`).
   - Theme switching uses `<meta name="color-scheme" content="light dark">` + `light-dark()` with system preference as default and no FOUC.
   - Minimum `48px × 48px` touch targets, `tabular-nums` on all numeric counters/dates, and WCAG 2.2 AA contrast.

---

## 2. Official Brand Palette (v2.0)

Aligned 1:1 with `Jabr App/docs/03_DESIGN_SYSTEM_UI.md`:
- **Deep Emerald:** `#0F3D2E`
- **Emerald Green:** `#1E6B52`
- **Warm Sand Gold:** `#C89B54`
- **Warm Off-White:** `#E6E2D8`
- **Crisp Alabaster (Light Surface):** `#F5F8F6`
- **Obsidian Emerald (Dark Surface):** `#0D1412`

---

## 3. Documentation Map

- `docs/01_ARCHITECTURE_BLUEPRINT.md` — System topology, Cloudflare edge rules, routing, security, and SEO.
- `docs/02_DESIGN_SYSTEM_WEB.md` — CSS token layer, `light-dark()` theming, typography, and component ergonomics.
- `docs/03_IMPLEMENTATION_PLAN.md` — Phased milestones, Cloudflare Pages deployment steps, and future extension playbook.
