# ACHYUT MEDIA Website

React 19 + Vite + Bootstrap 5 + React Router. Five pages: Home, About Us, Services, Portfolio, Contact (plus 404).

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
npm run preview
```

## Deploy to Netlify
1. Push the project to GitHub (or drag the `dist` folder into Netlify Drop after `npm run build`).
2. New site from Git: build command `npm run build`, publish directory `dist`.
3. `public/_redirects` (`/* /index.html 200`) makes React Router routes work on refresh.

## Where to edit
- Business details, nav, WhatsApp helper: `src/config.js`
- Services: `src/data/services.js`
- Portfolio: `src/data/portfolio.js` (supports `instagram`, `youtube` and `mp4` types, custom `thumbnail`, `portrait`/`landscape`)
- Colours and fonts: `:root` in `src/styles/global.css`
- Images: `public/images/` (optimised copies of the supplied assets)

## Before going live
- **Domain:** set `SITE_URL` in `src/config.js` (enables canonical + og:url) and replace `YOUR-DOMAIN.com` in `public/sitemap.xml` and `public/robots.txt`.
- **Instagram thumbnails:** Instagram does not provide thumbnails without login, so the three Reels show a branded poster. Add a screenshot per Reel to `public/images/portfolio/` and set `thumbnail` in `portfolio.js`.
- **Hero image:** it is cropped from the supplied banner (camera only, no "Academy" text). Replace `public/images/achyut-hero-camera.webp` if you get a dedicated studio photo.
- The contact form opens WhatsApp with a pre-filled message. Nothing is stored on a server.
- Instagram embeds can be blocked by Instagram or browsers; the modal always shows a "Watch on Instagram" link.
