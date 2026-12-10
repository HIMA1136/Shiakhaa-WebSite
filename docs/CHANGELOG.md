# Shaikhaa website — change log

Every change made to the site is recorded here, newest first. Each entry says what changed, where, and why, so the site can be reviewed (or rolled back) without reading the git history.

**How to preview:** run `npx serve .` in the repo root and open the printed address, or open `index.html` directly. Use the language button in the header to check both English and Arabic (right-to-left).

---

## 2026-12-10

### Policy and FAQ pages (privacy, pricing, FAQ)
- **Where:** `privacy-policy/index.html`, `pricing-policy/index.html`, `faq/index.html` (new), `css/legal.css`, `js/legal.js` (new); footer links in `index.html`; `foot.*` keys in `js/i18n.js`
- **Routes:** `/privacy-policy/`, `/pricing-policy/`, `/faq/` (each is a folder with `index.html`, so GitHub Pages serves them without a build step).
- **Effect:** bilingual pages (English / Arabic with RTL) sharing the site header and footer; footer on every page links to all three. Privacy policy text was supplied by the owner (Arabic) with an English translation. The pricing policy deliberately lists no prices: it points to the Salla app store listing.
- **Why:** public URLs needed for the Salla app listing (privacy policy, FAQ link) and to explain billing.

### Contact email set to Info@shaikhaa.com
- **Where:** `js/main.js` (`CONTACT_EMAIL`)
- **Effect:** the email shown in the Contact section, its `mailto:` link and the contact form's recipient now use `Info@shaikhaa.com`.
- **Why:** replaced the placeholder `hello@shaikhaa.com` with the real company address.
- **Commit:** `0f0ed6a`

### Initial website
- **Where:** whole repo (new, separate from Automation-sync)
- **Files:** `index.html`, `css/styles.css`, `js/i18n.js`, `js/main.js`, `assets/`, `README.md`
- **What was added:**
  - Header with section links, language toggle (English / العربية) and "Talk to us" button.
  - Hero with the pitch and a Daftra/Odoo → Shaikhaa → Salla diagram.
  - Stats band.
  - Solution no. 1 — Shaikhaa Sync: "without vs with" comparison and six main strengths (product sync, per-warehouse stock, preview before push, mapping and rules, webhooks, secure per-merchant tenants).
  - "How it works" in four steps.
  - "Why Shaikhaa" trust points.
  - Custom solutions section (integrations, automation, dashboards, extensions).
  - FAQ and contact form (opens the visitor's email app).
  - Footer.
  - Full Arabic translation with right-to-left layout; the language is remembered between visits.
- **Brand:** logo, favicon and integration icons copied from the app (`wwwroot`); colors taken from the app's `app.css` (navy `#0B3478`, teal `#10B89F`, blue `#1675D1`, green `#23A65B`).
- **Commit:** `9f8aea0`

---

## Open items

- Confirm marketing claims in the stats band ("Hours → minutes", "0 surprises") and the decorative "1,248 products in sync" figure.
- Native review of the Arabic copy in `js/i18n.js`.
- Choose hosting and push the repo (Azure DevOps / GitHub / Azure Static Web Apps).
- Optional: replace the mailto contact form with a real form backend.

## How to log a change

Add a new entry under today's date, above older ones:

```
### Short title
- **Where:** files or sections touched
- **Effect:** what visitors will see differently
- **Why:** reason for the change
- **Commit:** short hash
```
