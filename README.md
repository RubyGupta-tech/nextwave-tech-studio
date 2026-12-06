# NextWave Tech Studio

Official web application, portfolio showcase, case studies, and built-in lead CRM for **NextWave Tech Studio** — a boutique web design, full-stack development, and AI/tech consulting studio.

**Live Site:** [https://dnextwave.com](https://dnextwave.com)

---

## Highlights & Features

- **Studio Landing Page (`/`)**: Hero showcase, trust & stats bars, service offerings, 4-step workflow, interactive client project slider, featured success stories, client testimonials, and lead-capture contact form with live chat widget.
- **Portfolio Showcase (`/portfolio`)**: Multi-disciplinary showcase featuring live interactive demos and client projects in browser-mockup cards (managed via `src/data/portfolio.json`).
- **In-Depth Case Studies**:
  - **Quantum Leap Wealth** (`/case-studies/quantum-leap-wealth`) — Salesforce Starter CRM modernization & website brand alignment.
  - **Meridian Company Portal** (`/case-studies/meridian-company-portal`) — Full-stack employee & manager internal operations portal (`Next.js 15`, `React 19`, `TypeScript`, `Tailwind CSS`, `SQLite`).
- **Dedicated Service Pages**: Website Creation, Website Updates, Website Fixes, SEO & Local SEO, Internet Marketing, Enterprise Development, and ADA / WCAG 2.1 AA Compliance.
- **Built-In Admin CRM (`/admin`)**: Password-protected lead management dashboard backed by Neon Serverless Postgres and Resend for outbound replies and inbound client message tracking.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, Vite 6, React Router v7, Custom CSS |
| **Serverless API** | Vercel Serverless Functions (`/api`) |
| **Database** | Neon Serverless PostgreSQL (`@neondatabase/serverless`) |
| **Email & CRM** | Resend (`resend`) + inbound email webhooks |
| **Deployment** | Vercel (`vercel.json` SPA rewrites & cache headers) |

---

## Project Structure

```text
nextwave-tech-studio/
├── api/                         # Vercel serverless endpoints (leads, CRM replies, webhooks)
├── components/                  # Reusable UI sections & Admin CRM dashboard
│   └── pages/                   # Service pages, Portfolio, About, Resources & Case Studies
│       ├── MeridianCaseStudy.jsx
│       ├── QuantumLeapWealthCaseStudy.jsx
│       └── ...
├── public/                      # Static logos, portfolio screenshots & social assets
├── src/
│   ├── data/                    # portfolio.json, projects.js, testimonials.json
│   ├── styles/                  # global.css design system
│   ├── App.jsx                  # Client-side routes & scroll navigation
│   └── main.jsx                 # App entry point
├── vercel.json                  # Vercel routing & header configuration
├── vite.config.js               # Vite config (proxies /api to production in dev)
└── package.json
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Local Development

```bash
# Install dependencies
npm install

# Start Vite dev server (http://localhost:5173)
npm run dev
```

In development, `/api/*` requests are proxied via `vite.config.js` to the live Vercel deployment.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite local development server |
| `npm run build` | Builds the optimized production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across the project |

---

## Environment Variables (Vercel / Serverless API)

Configure the following environment variables in Vercel for the contact form, email notifications, and `/admin` CRM endpoints:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon PostgreSQL connection string for storing leads and messages |
| `RESEND_API_KEY` | Resend API key for lead notifications and CRM email replies |
| `ADMIN_PASSWORD` | Password used to authenticate `/admin` CRM API requests |

---

## Deployment

Deployed on **Vercel**. Pushing to `main` triggers an automatic production build (`vite build`) and serves SPA routes alongside `/api/*` serverless functions via `vercel.json`.

---

## Contact

**NextWave Tech Studio** — [dnextwave.com](https://dnextwave.com)
