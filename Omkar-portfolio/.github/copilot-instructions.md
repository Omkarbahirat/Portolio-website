## Repo overview

- Monorepo-like structure with two top-level folders: `client/` (Vite + React + Tailwind CSS) and `server/` (Express).
- Portfolio website for Omkar Bahirat with dual theme (dark/light mode), parallax effects, and contact form.
- The server provides a JSON API (mounted under `/api`) including a contact form endpoint with nodemailer integration.
- In production, the server serves the client's `dist/` build.

## Quick dev commands

- Run the client dev server (hot reload):
  - cd into `client/` and run `npm run dev` (uses Vite on port 5173).
- Run the server in development (auto-restart):
  - cd into `server/` and run `npm run dev` (uses `nodemon index.js` on port 4000).
- Build for production:
  - In `client/`: `npm run build` -> outputs `client/dist` which the server will serve when `NODE_ENV=production`.
  - In `server/`: `npm start` to run `node index.js` in production.

Note: environment variables are loaded from `server/.env`. The default PORT is `4000` and `NODE_ENV` defaults to `development`.

## Key files and patterns

- `server/index.js` — app entry point. Loads `.env`, configures CORS, JSON body parsing, mounts API routes, and (in production) serves `client/dist` as static files.
- `server/api.js` — implements API routes (health, projects, contact form with nodemailer). Routes are mounted under `/api`.
- `client/src/context/ThemeContext.jsx` — manages dual theme system (Dark: #00FF88 on #000000, Light: #00AA66 on #FFFFFF).
- `client/src/components/` — modular components: Navbar (fixed with scroll effect), Hero (parallax), Education, WorkExperience, Certifications, Skills, Projects, Contact (form with validation), Footer.
- `client/vite.config.js` — includes proxy configuration for `/api` requests to `http://localhost:4000` in development.
- Key dependencies:
  - Client: `react`, `framer-motion` (animations), `react-icons`, `tailwindcss`
  - Server: `express`, `cors`, `dotenv`, `nodemailer`, `nodemon` (dev)

## Theme System

- Dual theme toggle: Dark mode (default) uses green (#00FF88) on black (#000000); Light mode uses green (#00AA66) on white (#FFFFFF).
- Theme persisted in localStorage and applied via ThemeContext.
- All components use `useTheme()` hook to access theme colors dynamically.

## Component Patterns

- All sections use Framer Motion for scroll animations (`initial`, `whileInView`, `viewport={{ once: true }}`).
- Hero section has parallax effect based on scroll position.
- Navbar transitions from transparent to solid background on scroll.
- Contact form validates email format and displays success/error messages.
- Cards in Work Experience and Projects have hover scale effects and shadow animations.

## API Endpoints

- `GET /api/health` — health check endpoint
- `GET /api/projects` — returns project list (placeholder)
- `POST /api/contact` — sends email via nodemailer (requires EMAIL_* env vars)

## Email Configuration

- Contact form uses nodemailer. Configure `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS`, and `CONTACT_EMAIL` in `server/.env`.
- For testing, use Ethereal (https://ethereal.email/) to create temporary test accounts.
- For production, configure Gmail (with App Password) or other SMTP service.

## How to modify and test locally

1. Start server: `cd server; npm run dev` (visit http://localhost:4000). Confirm `GET /api/health` returns `{ status: 'ok' }`.
2. Start client: `cd client; npm run dev` (visit http://localhost:5173 by default).
3. Test contact form: Submit form and check server console for preview URL (if using Ethereal).
4. To test production: `cd client; npm run build` then `cd server; $Env:NODE_ENV='production'; npm start`. The server serves built static files from `client/dist`.

## When adding new features

- New sections: Create component in `client/src/components/`, import in `App.jsx`, use `useTheme()` for styling.
- New API routes: Add to `server/api.js`, follow existing pattern with validation and error handling.
- Styling: Use Tailwind classes and inline styles with theme colors from `useTheme()`.
- Animations: Use Framer Motion with consistent patterns (whileInView, whileHover, whileTap).

## Ask the maintainer if:

- You need actual email credentials for production deployment.
- You want to add a database for storing contact form submissions.
- You need social media profile URLs or certification credential links.
- You want to change the deployment strategy (e.g., separate hosting for client and API).

