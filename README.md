# Jabr (جَبْر) — Official Website

A serene, zero-tracker, bilingual (`ar` RTL / `en` LTR) static product website for the **Jabr (جَبْر)** offline-first Android Qada prayer companion (`com.jabr.app`), built with **Astro (Static Output)** and pure modern Web standards for **$0 hosting on Cloudflare Pages**.

---

## Highlights

- **Zero-Upgrade Architecture:** Compiles to static HTML/CSS/assets (`dist/`) with 0 KB framework runtime JS.
- **100% Privacy-First:** Self-hosted fonts (`IBM Plex Sans Arabic`, `Plus Jakarta Sans`, `Amiri`, `Reem Kufi`), zero cookies, zero external CDNs, strict Content-Security-Policy (`public/_headers`).
- **True RTL ↔ LTR Parity:** CSS Logical Properties + script-aware typography, ready to expand from `ar`/`en` to all 28 app languages by adding JSON/Markdown files.
- **Google Play Ready:** Dedicated `/ar/privacy` and `/en/privacy` pages matching Jabr's Data Safety declaration, plus `/.well-known/assetlinks.json` and `SoftwareApplication` JSON-LD.

---

## Commands

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Verify i18n key parity, build static output, and audit dist/
npm run verify

# Build production static bundle (outputs to dist/)
npm run build
```

---

## Deploy to Cloudflare Pages ($0/month)

1. Push this folder to GitHub (recommended repo slug: `jabr-website`).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**:
   - **Build command:** `npm run verify` (or `npm run build`)
   - **Build output directory:** `dist`
   - **Environment variable:** `NODE_VERSION = 24`
3. Attach your custom domain (or use the free `*.pages.dev` subdomain).
4. Host large APK binaries (>25 MiB) on **GitHub Releases** and update `download` URLs in `src/config/site.ts` and `public/_redirects`.

---

## Documentation

- [AGENTS.md](AGENTS.md) — Engineering Constitution
- [01_ARCHITECTURE_BLUEPRINT.md](docs/01_ARCHITECTURE_BLUEPRINT.md) — System Architecture & Edge Topology
- [02_DESIGN_SYSTEM_WEB.md](docs/02_DESIGN_SYSTEM_WEB.md) — Web Design System & Accessibility
- [03_IMPLEMENTATION_PLAN.md](docs/03_IMPLEMENTATION_PLAN.md) — Implementation Plan & Extension Playbook
