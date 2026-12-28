# 03 — Implementation Plan & Extension Playbook

## 1. Implementation Milestones

### Phase 1: Foundation, Tooling & Edge Config
- Initialize `package.json` (`astro`, `@astrojs/sitemap`, verification scripts).
- Configure `astro.config.mjs` with `output: 'static'` and site URL placeholder.
- Add Cloudflare edge configs (`public/_headers`, `public/_redirects`), `robots.txt`, and `public/.well-known/assetlinks.json`.

### Phase 2: Brand Assets & Design System CSS
- Import self-hosted fonts from `Jabr App/app/src/main/res/font/` into `public/fonts/`.
- Copy official v2.0 Play Store icon & feature graphic (`public/brand/`) and encode exact vector SVG paths for `JabrBrandMark`.
- Implement `tokens.css`, `base.css`, `layout.css`, and `components.css` using `light-dark()` and CSS Logical Properties.

### Phase 3: Typed i18n & Content Collections
- Create `src/i18n/catalog.ts`, `ar.json`, and `en.json` with strict structural parity.
- Define Astro Content Collections (`src/content/config.ts`) for:
  - `legal`: Google Play Privacy Policy (`ar`, `en`).
  - `releases`: Versioned app changelog (`v2.0.0`, etc.).

### Phase 4: Layouts, Components & Bilingual Pages
- Build `BaseLayout.astro` (FOUC-free color-scheme script, `hreflang`, OpenGraph, `SoftwareApplication` JSON-LD).
- Build `SiteHeader.astro` (responsive popover/inline nav, language switcher, 2-state theme toggle), `HeroSection.astro`, `FeatureGrid.astro`, `QadaPreviewCalculator.astro` (progressive Vanilla JS widget matching Jabr's Y/M/D duration logic), `PrivacyPledge.astro`, `FaqAccordion.astro`, and `SiteFooter.astro`.
- Build routes: `/`, `/{lang}/`, `/{lang}/privacy/`, `/{lang}/download/`, `/{lang}/changelog/`.

### Phase 5: Automated Verification & Launch
- Run `scripts/check-i18n.mjs` (verifies every locale matches `en.json` / `ar.json` keys).
- Run `astro build` and `scripts/audit-dist.mjs` (confirms zero external script/font domains, valid security headers, and generated pages).

---

## 2. Launch Checklist (Cloudflare Pages)

1. Replace placeholder `site` domain in `astro.config.mjs` and `src/config/site.ts` once domain or `*.pages.dev` URL is finalized.
2. Replace Google Play URL and GitHub Releases URL in `src/config/site.ts` and `public/_redirects` once published.
3. Update `sha256_cert_fingerprints` in `public/.well-known/assetlinks.json` with your Play App Signing SHA-256 fingerprint (optional, for App Links).
4. Connect Git repo to Cloudflare Pages (`npm run verify` → `dist`).
5. Copy the live `https://<domain>/en/privacy/` (or `/ar/privacy/`) URL into Google Play Console → App Content → Privacy Policy.

---

## 3. Future Extension Playbook (Zero Refactoring Needed)

- **Adding any of Jabr's 28 languages (e.g., `ur`, `id`, `fr`, `tr`):**
  1. Add the locale entry to `src/i18n/catalog.ts`.
  2. Copy `en.json` to `src/i18n/<code >.json` and translate.
  3. Add `src/content/legal/<code>/privacy.md` (falls back to `en` if omitted).
  4. Run `npm run verify`—all pages and `hreflang` tags generate automatically.
- **Adding a Contact / Feedback Form:**
  - Add `functions/api/contact.ts` (Cloudflare Pages Functions) + Cloudflare Turnstile widget; no backend server needed.
- **Adding Guides / Islamic Qada Rulings Articles:**
  - Add a `guides` collection in `src/content/config.ts` and drop Markdown files per locale.
