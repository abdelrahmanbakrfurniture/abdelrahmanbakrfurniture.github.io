# Abdelrahman Bakr Furniture — Website

**Live:** https://abdelrahmanbakrfurniture.github.io

Engineered with Precision. Crafted with Passion. — Crafted to Fit Your Life.

## Editing the site
Everything editable lives in the `CONFIG` block at the top of `index.html`:
- `contact` — WhatsApp, phone, email, social links, address, hours
- `projects` — portfolio projects (cover, images, details, drawings, video)
- `testimonials` — real client reviews (text, rating, video, photo)
- `heroMedia`, `aboutImage`, `categoryCovers`, `materialsPhotos`, `factoryPhotos`
- `gtmId`, `metaPixelId`, `tiktokPixelId` — load only after cookie consent

Images can be full URLs or files committed next to `index.html` (e.g. `images/kitchen-1.webp`).
Official logo files are in `brand/`.

Changes go live about 1 minute after each commit to `main`.

## Site build (since Dec 2026 — real page URLs for Google)
The site is no longer edited inside `index.html`. Every page (`/`, `/collections/<slug>/`, `/projects/<slug>/`, `/contact/` …) is a small HTML shell with its own SEO title/description, and all pages share `/assets/site.js` + `/assets/site.css`.
- Edit content in `_src/config.js` (projects, photos, contact) and copy/SEO in `_src/seo.py`, app code in `_src/app.js`.
- Rebuild: `cd _src && python3 build.py` → regenerates all pages, `assets/`, `sitemap.xml`, `robots.txt`, `404.html`. Then commit and push.
- `_src/` is not published (GitHub Pages skips folders that start with `_`).
