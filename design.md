# Mauriya.com — Design System & Rewrite Specification (`design.md`)

**Brand:** **MAURIYA** — *Traditional Myanmar Medicine Production* (မောရိယ မန်းဆေး / မောရိယ ဆေးတိုက်)  
**Domain:** `mauriya.com`  
**Architecture:** Zero-dependency Vanilla HTML5 · CSS3 · ES6 JavaScript (Static-first for 99.99% uptime and <1s load speed)

---

## 1. Why Rewrite `mauriya.com` (Problem -> Solution)

The legacy `mauriya.com` site suffered from frequent server downtime, broken third-party tracker images (`StatCounter`), non-responsive fixed-width layouts, and outdated table/image-button navigation (`Home`, `History`, `Product`, `Production`, `Direction`, `Contact`).

This rewrite preserves every original navigation section and visual brand heritage while transforming the site into a **static, fault-tolerant, mobile-responsive bilingual (Myanmar + English) web experience** that can be hosted free on Cloudflare Pages, Netlify, GitHub Pages, or Vercel with virtually zero downtime.

---

## 2. Site Principles

### Core Principles
1. **Uninterrupted 24/7 Availability:** Eliminate server crashes and database bottlenecks using pure static assets (`index.html`, `styles.css`, `app.js`).
2. **Preserve Brand Heritage & Authenticity:** Honor the iconic green-and-gold **Peacock Emblem (ဒေါင်းတံဆိပ်)**, vermilion **MAURIYA** wordmark, Mandalay origin (75th Street, Mawragyi Quarter), and official registration (`Reg: NO - 0601 Y 2779`).
3. **Streamline Product Discovery & Inquiries:** Help retail buyers, pharmacies, and distributors inspect product formats, verify production standards, locate the Mandalay headquarters (`Direction`), and send orders/inquiries (`Contact`).

---

## 3. Color Palette (Heritage Emerald, Peacock Gold & Vermilion)

Inspired directly by the original `mauriya.com` packaging and emblem, refined for modern WCAG contrast and readability:

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-cream` | `#FCFBF7` | Warm parchment page canvas |
| `--bg-emerald-deep` | `#064E26` | Hero backdrop, primary brand banners, footer |
| `--bg-emerald-mid` | `#0B6B36` | Secondary gradient stops, badges |
| `--accent-gold` | `#FACC15` | Heritage frame accent, peacock highlights, active borders |
| `--accent-gold-soft` | `#FEF9C3` | Subtle callout backgrounds |
| `--brand-red` | `#D92626` | Classic `MAURIYA` wordmark & ribbon highlights |
| `--text-ink` | `#112218` | Primary body headings and copy |
| `--text-muted` | `#475E50` | Secondary captions and descriptions |
| `--border-sage` | `#D7E3DA` | Card and table borders |

---

## 4. Typography & Bilingual Support

* **Latin Display & UI:** `Plus Jakarta Sans` / `Merriweather` (warm editorial authority)
* **Myanmar Script:** `Noto Sans Myanmar` / `Padauk` (`line-height: 1.8` for clean ascenders/descenders and stacked consonants)
* **Bilingual Toggle (`MM / EN`):** Instant client-side language switcher in the header allowing visitors to view headings, navigation, and descriptions in Myanmar or English.

---

## 5. Information Architecture (Preserving Original Sitemap)

| Section / Route | Content |
| :--- | :--- |
| **Home (`#home`)** | Peacock crest, **MAURIYA — Traditional Myanmar Medicine Production**, heritage badges (`Reg: NO - 0601 Y 2779`, Mandalay), and quick CTAs. |
| **History (`#history`)** | Mauriya's shared Royal Place account, Mandalay origin (75th Street, Mawragyi Quarter), heritage history, and authenticity markers. |
| **Product (`#product`)** | Product showcase covering the 4 core packaging formats (Heritage Tin/Pack, Family Multi-Sachet Pouch, Herbal Tablets Bottle, Emerald Box) with category filters. |
| **Production (`#production`)** | 4-step quality workflow: Botanical Sourcing -> Traditional Formulation -> Hygienic Processing -> Tamper-Evident Packaging. |
| **Direction (`#direction`)** | 75th Street, between 32nd and 33rd Streets, Mawragyi Quarter, Mandalay; operating hours, an embedded Google Maps view, and direct map navigation. |
| **Contact (`#contact`)** | Retail & wholesale inquiry form with client-side validation + deployment guide notes for zero-downtime static hosting. |
