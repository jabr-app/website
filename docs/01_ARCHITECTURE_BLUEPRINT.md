# 01 — Architecture Blueprint (`jabr-website`)

## 1. Executive Summary

This architecture delivers a permanent, zero-maintenance, zero-cost web presence for **Jabr (جَبْر)** (`com.jabr.app`). By compiling typed i18n dictionaries, Markdown legal/release content, and Web-standard CSS into pure static files (`dist/`), the deployed website has **no server runtime, no database dependencies, no external CDN risks, and no framework lock-in**.

---

## 2. System & Edge Topology

```text
  [ Source Repo: jabr-website ]
            │
            ▼ (Git Push / CI)
  [ Build Gate: npm run verify ]
    ├── 1. check-i18n.mjs       (100% key parity across locales)
    ├── 2. astro build          (Compiles static HTML/CSS + sitemap.xml)
    └── 3. audit-dist.mjs       (Verifies 0 external trackers/CDNs & critical files)
            │
            ▼
  [ Cloudflare Pages Edge (Free Tier — $0/mo) ]
    ├── Unlimited static bandwidth & HTTP/3 + Brotli
    ├── Automatic TLS 1.3 SSL
    ├── public/_headers         (CSP, HSTS-ready, X-Frame-Options, 1-yr immutable fonts/assets)
    ├── public/_redirects       (Clean locale fallback + /download gateway)
    ├── /.well-known/assetlinks.json (Android App Links verification)
    └── Optional: /functions/api/*   (Cloudflare Workers runtime if contact API ever added)

  [ External Binary Distribution (>25 MiB safe) ]
    ├── Google Play Store (Primary)
    └── GitHub Releases   (Direct signed APK + SHA-256 verification)
```

---

## 3. Why This Architecture Never Requires a Rewrite

| Common Failure Mode | Architectural Elimination |
|---|---|
| **Framework breaking upgrades** | `dist/` is pure HTML5/CSS3; runtime does not depend on Astro at all once built. |
| **Adding RTL/new languages breaks CSS** | 100% CSS Logical Properties (`inline-start`, `inline-end`, `block-size`) + script-aware `catalog.ts`. |
| **Third-party CDN/font deprecation** | All fonts (`.ttf`/`.woff2`), SVGs, and screenshots are self-hosted in `public/`. |
| **Hosting cost spikes on viral traffic** | Cloudflare Pages static assets have unlimited free bandwidth. |
| **Adding dynamic endpoints later** | Drop a file in `functions/api/` (Cloudflare Pages Functions, 100k req/day free) without changing the frontend. |
| **25 MiB Cloudflare Pages file limit** | APK binaries live on GitHub Releases / Google Play; website only links to them. |

---

## 4. Routing & Information Architecture

### URL Map
- `/` — Lightweight locale gateway (HTML/meta + edge-friendly instant routing to `/ar/` or `/en/`, plus visible manual locale chooser for crawlers & no-JS clients).
- `/{lang}/` — Primary Product Showcase (Hero with live v2.0 Progress Ring emblem, Privacy-First Pledge, Core Features, Interactive Qada Time Preview, Screenshots, FAQ Accordion, Download CTA).
- `/{lang}/privacy/` — Google Play Store compliant Privacy Policy (aligned with Data Safety form).
- `/{lang}/download/` — Official Download Hub (Google Play badge, Direct APK via GitHub Releases, SHA-256 verification steps, minimum Android 8.0 API 26 requirements).
- `/{lang}/changelog/` — Versioned release history rendered from `src/content/releases/`.
- `/sitemap-index.xml`, `/robots.txt`, `/.well-known/assetlinks.json` — Automated discovery & Android verification.

---

## 5. Security & Privacy Architecture

### Strict Content Security Policy (`public/_headers`)
- `default-src 'self'`
- `script-src 'self' 'unsafe-inline'` *(only tiny inline theme FOUC-prevention script + JSON-LD; or hash-pinned)*
- `style-src 'self' 'unsafe-inline'`
- `font-src 'self'`
- `img-src 'self' data:`
- `connect-src 'none'` *(enforces at browser level that the site makes zero background network calls)*
- `object-src 'none'`
- `frame-ancestors 'none'` (`X-Frame-Options: DENY`)

---

## 6. Folder Naming Note

The project is housed in `D:\Web Development\Projects\Jabr website` to sit consistently beside `D:\Web Development\Projects\Jabr App`, while `package.json` uses `"name": "jabr-website"`. When creating a GitHub repository or Cloudflare Pages project, use the URL-safe slug **`jabr-website`**.
