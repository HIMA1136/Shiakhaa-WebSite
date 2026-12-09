# Shaikhaa website

Marketing site for Shaikhaa: who we are, our first solution (Shaikhaa Sync — Daftra/Odoo to Salla), and custom-solution enquiries. Static HTML/CSS/JS, no build step. English and Arabic (RTL) with a language toggle.

## Run locally

```
npx serve .
```

or open `index.html` directly.

## Edit

- Copy for both languages: `js/i18n.js` (keys match `data-i18n` in `index.html`)
- Styling and brand colors: `css/styles.css` (`:root`)
- Contact address: `CONTACT_EMAIL` at the top of `js/main.js`
- Logo and integration icons: `assets/`

## Change log

All changes are recorded in [docs/CHANGELOG.md](docs/CHANGELOG.md). Add an entry with every change.

## Add the next solution

Duplicate the `#solutions` section in `index.html`, add its keys to both languages in `js/i18n.js`.

## Deploy

Any static host works (Azure Static Web Apps, Netlify, GitHub Pages, Cloudflare Pages): publish the repo root.
