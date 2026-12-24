# Sri Yaksha Technologies v5 — Cinematic frontend
This replacement package updates only the frontend directory. Preserve the existing backend, MySQL database, migrations, admin account and Gmail SMTP credentials.

## Install (Windows)
1. Stop the old Vite frontend with Ctrl+C. Leave the backend running on its current port (4000 by default).
2. Back up the old frontend directory by renaming it frontend-v4-backup.
3. Extract this archive into your project directory next to backend.
4. Copy your prior frontend .env into the new frontend directory, or run `copy .env.example .env`. Keep VITE_API_BASE_URL set to your real backend URL (locally http://localhost:4000/api).
5. Run `npm ci` then `npm run dev`. Open the address Vite prints (usually http://localhost:5173).
6. Test a real inquiry with an address you control and confirm it is saved and emailed through your existing backend.

## Changes
- Edge-to-edge, fullscreen cinematic homepage with bottom-left copy and an overlay floating navigation.
- Warm charcoal and gold accents. No boxed hero, toy character, or 3D library. No grid of decorative homepage service tiles; services are rows with live API data.
- Native muted, autoplaying looping video with pause/play, poster fallback and reduced-motion support. The bundled background is a motion treatment of an original illustrative still, not live-action filming.
- The supplied sample prompt was adapted for Sri Yaksha, retaining its visual principles rather than its unrelated prosthetics video, SVG logo, marketing copy or unverified claims. If you have permission to use a different video, set optional VITE_HERO_VIDEO_URL to its direct video URL and restart Vite; a local path can also be used. Use a video with a compatible codec and a suitable license.
- Existing public pages, contact form, admin routes and API contracts retained. No changes to database or mail settings.
- Tailwind, React, TypeScript, existing Router and Axios retained; Three.js removed.
- Vercel SPA rewrites retained. Use `npm run build` with the deployment API URL. Never include backend secrets in frontend environment files.

## Verification
TypeScript and Vite build passed. Chromium desktop and mobile checks verified full-screen autoplaying background video, pause/resume, scroll navigation, reduced-motion fallback, eight public routes, seven service rows with mock API data, a service-preselected mock contact submission, mobile menu, and no uncaught JS errors. The mock submission did not send real email or access your local MySQL database.
