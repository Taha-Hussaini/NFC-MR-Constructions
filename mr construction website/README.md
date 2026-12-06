# MR CONSTRUCTION Website

A standalone, zero-build, responsive single-page business website for **MR CONSTRUCTION** (*Construction and Development*).

## File Structure

- `index.html` — Single-page semantic HTML structure (Home, About Us, Our Services, Project Gallery, Contact Us)
- `css/styles.css` — Black, white, and gold architectural theme, responsive grid system, and subtle animations
- `js/config.js` — Central configuration for business details, Google Review URL, editable service cards, and gallery items
- `js/components.js` — Reusable DOM component builders
- `js/main.js` — Navigation, active scroll tracking, gallery category filtering, lightbox modal, and scroll reveals
- `assets/images/` — Local brand logo and architectural photography

## Easy Maintenance (How to Customize)

All editable business data lives in `js/config.js`:

1. **Google Review URL**:
   Open `js/config.js` and update `business.googleReviewUrl` with your direct Google Business Profile review link (e.g. `https://g.page/r/YOUR_ID/review`).
2. **Services**:
   Edit, add, or reorder entries inside `MR_CONFIG.services`.
3. **Project Gallery**:
   Replace sample images inside `assets/images/` and update `MR_CONFIG.gallery.items` and `MR_CONFIG.gallery.notice` when actual client project photos are ready.
4. **Contact Links**:
   WhatsApp prefilled message, phone number, and Instagram URL are configured inside `MR_CONFIG.business` and bound automatically across the page.

## Running Locally

Open `index.html` directly in any modern browser, or serve statically with:

```powershell
python -m http.server 8080
```
