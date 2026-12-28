<div align="center">

![Jabr Feature Banner](public/brand/jabr-og-card.png)

# Jabr (جَبْر) — Official Website

**رفيقك الهادئ لقضاء ما فاتك من صلوات**  
*Serene, zero-tracker, bilingual (`ar` RTL / `en` LTR) static product website for the **Jabr** offline-first Android Qada prayer companion (`com.jabr.app`).*

[![Astro Static](https://img.shields.io/badge/Astro-Static%20Output-0F3D2E?style=for-the-badge)](astro.config.mjs)
[![Cloudflare Pages](https://img.shields.io/badge/Hosting-Cloudflare%20Pages%20%240-1E6B52?style=for-the-badge)](https://jabr-app.pages.dev)
[![Zero Trackers](https://img.shields.io/badge/Telemetry-Zero%20Trackers-C89B54?style=for-the-badge)](public/_headers)

</div>

---

## Jabr Organization Ecosystem

| Project | Repository | Purpose |
|---|---|---|
| **Official Website** | [`jabr-app/website`](https://github.com/jabr-app/website) | Bilingual landing page, interactive pace preview, download hub & Play Store Privacy Policy |
| **Android App** | [`jabr-app/android`](https://github.com/jabr-app/android) *(Private)* | Native Kotlin + Jetpack Compose offline-first Qada companion (`com.jabr.app`) |
| **Org Profile** | [`jabr-app/.github`](https://github.com/jabr-app/.github) | Organization overview, brand banner & security disclosure policy |

---

## Architecture Highlights

- **Zero-Upgrade Static Core:** Compiles via Astro (`output: 'static'`) to pure HTML5, CSS3, and self-hosted assets (`dist/`) with **0 KB framework runtime JavaScript**.
- **100% Privacy Parity:** Self-hosted brand fonts (`IBM Plex Sans Arabic`, `Plus Jakarta Sans`, `Amiri`, `Reem Kufi`), zero cookies, zero external font/analytics CDNs, and browser-enforced `connect-src 'none'` via [`public/_headers`](public/_headers).
- **True RTL ↔ LTR Parity:** Built strictly with CSS Logical Properties (`inline-start`, `inline-end`), automatic `<meta name="color-scheme" content="light dark">` + `light-dark()` theming, and script-aware font routing—ready to scale to all 28 app languages by dropping in JSON/Markdown files.
- **Google Play & Android Ready:** Hosts permanent `/ar/privacy/` and `/en/privacy/` disclosures aligned with Jabr's Data Safety declaration, `/.well-known/assetlinks.json`, `sitemap-index.xml`, and `SoftwareApplication` JSON-LD.

---

## Site Map

| Route | Purpose |
|---|---|
| `/` | Browser-preferred locale gateway (`/ar/` or `/en/`) with accessible manual selector |
| `/ar/` & `/en/` | Hero showcase, core features, interactive Qada pace calculator, privacy pledge & FAQ |
| `/ar/download/` & `/en/download/` | Google Play & signed APK hub, checksums, and Android 8.0+ specs |
| `/ar/privacy/` & `/en/privacy/` | Google Play Store Privacy Policy (zero data collected, zero internet permission) |
| `/ar/changelog/` & `/en/changelog/` | Versioned release history rendered from Markdown content collections |
| `/.well-known/assetlinks.json` | Android App Links verification template for `com.jabr.app` |

---

## Project Structure

```text
├── docs/                       # Architecture blueprint, Web design system & implementation plan
├── public/
│   ├── .well-known/            # assetlinks.json
│   ├── brand/                  # Official v2.0 icon, OG card & vector mark
│   ├── fonts/                  # Self-hosted brand typography (.ttf)
│   ├── _headers                # Cloudflare security headers & immutable caching
│   ├── _redirects              # Shorthand route redirects (/privacy, /download, /changelog)
│   └── robots.txt
├── scripts/
│   ├── check-i18n.mjs          # Enforces 100% translation key parity across locales
│   └── audit-dist.mjs          # Audits dist/ completeness, 25 MiB limit & zero external CDNs
└── src/
    ├── components/             # Semantic, accessible Astro UI components
    ├── config/site.ts          # Central site URLs, Play Store & release links
    ├── content/                # Typed Markdown collections (legal/, releases/)
    ├── i18n/                   # Locale catalog + ar.json / en.json dictionaries
    ├── layouts/BaseLayout.astro
    ├── pages/                  # Static localized routes ([lang]/*)
    └── styles/                 # Design tokens, logical base/layout & component styles
```

---

## Local Development & Quality Gates

Requires **Node.js 24+** (`npm 11+`).

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Run full quality gate (i18n parity + Astro static build + dist security/size audit)
npm run verify

# Build production output only (outputs to dist/)
npm run build
```

---

## Cloudflare Pages Deployment ($0/month)

1. Connect **`jabr-app/website`** in **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Configure the build settings:
   - **Production branch:** `main`
   - **Framework preset:** `Astro`
   - **Build command:** `npm run verify`
   - **Build output directory:** `dist`
   - **Environment variable:** `NODE_VERSION = 24`
3. Before launching publicly, update `siteUrl`, `playStoreUrl`, `githubReleasesUrl`, and `isStorePublished` in [`src/config/site.ts`](src/config/site.ts) (plus `site` in [`astro.config.mjs`](astro.config.mjs) and [`public/robots.txt`](public/robots.txt)).
   - *Note:* Because `jabr-app/android` is a private repository, publish public signed APKs (>25 MiB safe) via Google Play or a dedicated public `jabr-app/releases` repository.

---

## Documentation

- [`AGENTS.md`](AGENTS.md) — Engineering Constitution & architectural invariants
- [`docs/01_ARCHITECTURE_BLUEPRINT.md`](docs/01_ARCHITECTURE_BLUEPRINT.md) — System Architecture & Edge Topology
- [`docs/02_DESIGN_SYSTEM_WEB.md`](docs/02_DESIGN_SYSTEM_WEB.md) — Web Design System & WCAG 2.2 AA Standards
- [`docs/03_IMPLEMENTATION_PLAN.md`](docs/03_IMPLEMENTATION_PLAN.md) — Implementation Plan & Future Extension Playbook
