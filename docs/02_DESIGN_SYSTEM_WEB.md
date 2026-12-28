# 02 — Web Design System & Accessibility Specification

## 1. Visual Identity Parity (Jabr v2.0)

Directly mirrors `Jabr App/docs/03_DESIGN_SYSTEM_UI.md` ("Quiet Luxury"):

| Token | Hex | Role |
|---|---|---|
| `--brand-deep-emerald` | `#0F3D2E` | Primary brand surfaces, Hero/Header dark canvas, Brand emblem backdrop |
| `--brand-emerald-green` | `#1E6B52` | Primary CTAs (Light), 20% progress ring arc, subtle borders |
| `--brand-emerald-bright` | `#36A882` | Active emerald accents in Dark Mode (WCAG AA contrast on dark surfaces) |
| `--brand-warm-sand-gold` | `#C89B54` | Jeem diamond nuqta, `JABR` wordmark, milestones, subtle dividers |
| `--brand-warm-gold-soft` | `#E2B96F` | Readable gold text/highlights on dark surfaces |
| `--brand-warm-off-white` | `#E6E2D8` | 80% progress ring arc, Jeem lettermark, primary text on dark surfaces |
| `--surface-light` | `#F5F8F6` | Crisp Alabaster page canvas (Light Mode) |
| `--surface-dark` | `#0D1412` | Quiet dark canvas (Dark Mode) |

---

## 2. Color Scheme & FOUC-Free Theme Toggle

Following modern Web standards:
1. `<meta name="color-scheme" content="light dark">` sits in `<head>`.
2. A tiny synchronous inline script immediately after `<meta>` reads `localStorage.getItem("color-scheme")` (falling back gracefully inside `try/catch` to `"light dark"`).
3. `:root` declares `color-scheme: light dark;` and maps `:has(> head > meta[name="color-scheme"][content="dark" | "light"])` in CSS so colors (`light-dark()`) and browser UI (scrollbars, form controls) adapt without JS class juggling.
4. A clean two-state header toggle lets users switch between system default and temporary opposite override without trapping them if OS theme changes later.

---

## 3. Self-Hosted Typography & Script Routing

Fonts are copied from `Jabr App/app/src/main/res/font/` into `public/fonts/`—zero external Google Fonts requests:
- **Arabic UI & Wordmark (`ar`):** `IBM Plex Sans Arabic` (Regular, Medium, SemiBold, Bold) + `Reem Kufi` (Bold) for display accents.
- **English UI (`en`):** `Plus Jakarta Sans` (Regular, Medium, SemiBold, Bold).
- **Spiritual Quotes:** `Amiri` (Regular, Bold).
- **Tabular Numerals:** `font-variant-numeric: tabular-nums;` applied globally to stats, estimates, durations, and release versions.

---

## 4. Layout, Motion & Accessibility (WCAG 2.2 AA)

- **Logical CSS Only:** All spacing, borders, radii, and positioning use `inline`/`block` logical properties.
- **Touch Ergonomics:** Minimum `48px × 48px` hit targets on all buttons, nav links, language toggles, and FAQ summaries.
- **Accessible Navigation:** Single `<nav>` landmark using native `popover="auto"` on narrow viewports and inline flex on wide viewports, with `aria-current="page"`.
- **Native Disclosures:** FAQ accordion built with native `<details>` / `<summary>` (no headings inside `<summary>`) and `details::details-content` smooth transition gated behind `prefers-reduced-motion: no-preference`.
- **Zero Layout Shift (`CLS = 0`):** Every image/SVG defines explicit `width` and `height`.
