# Alien DNS Landing Page

A responsive React + Vite landing page with GSAP and ScrollTrigger animations.

## Requirements
- Node.js 18+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Main files
- `src/App.jsx` — page sections, navigation, interactions and enquiry form
- `src/styles.css` — responsive dark visual system and CSS animations
- `src/main.jsx` — React entry point

## Contact form behaviour
The enquiry form opens the visitor's default email application and pre-fills a message addressed to `info@aliendns.in`. It does not save submissions to a database. For server-side submissions, connect it to a backend/API and add spam protection.

## Content verification
The page uses publicly displayed business information from the existing Alien DNS website. Coverage, plan availability, current prices, service-level commitments and carrier arrangements should be confirmed with Alien DNS before publishing. The old site's testimonial content was not reused because it appears to contain template/demo copy.

## Deployment
Build with `npm run build` and deploy the generated `dist/` folder to Vercel, Netlify or another static hosting provider. For Vercel, the framework preset can be Vite, build command `npm run build`, output directory `dist`.
