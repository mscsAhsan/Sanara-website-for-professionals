# Sanara Healthcare Website

A premium, universal healthcare website template built with React + Vite. Public website, multi-step appointment booking, telemedicine, patient portal, clinic admin dashboard, AI chatbot and live chat - in one design system that rebrands for any medical specialty (dental, dermatology, pediatrics, physiotherapy, veterinary, women's health, cardiology, mental health, cosmetic, general practice and more).

> **Placeholder data:** every clinic name, doctor, patient, statistic, review and price in this project is fictional template data. Swap it per client before going live. The AI chatbot never diagnoses or prescribes.

## Stack

- Vite 5 + React 18 + react-router-dom + framer-motion + lucide-react
- Hand-written CSS design system (`src/index.css` + page styles in `src/styles/`)
- Express local API server + Vercel serverless functions in `api/`
- Optional Turso (libSQL) storage for contact messages, bookings and chat logs

## Run locally

```bash
npm install
npm run dev        # Vite on :5173 + API on :8787 (proxied)
npm run build      # production build to dist/
```

## Environment variables

Copy `.env.example` to `.env` (server-side only, never commit real keys):

| Variable | Purpose |
| --- | --- |
| `GROQ_API_KEY` | AI chatbot "Sana" primary provider (llama-3.3-70b-versatile) |
| `COHERE_API_KEY` | Chatbot fallback provider (command-a-03-2025) |
| `TURSO_DATABASE_URL` | Optional database for messages, bookings, chat logs |
| `TURSO_AUTH_TOKEN` | Turso auth token |

Without keys the site still works: the chatbot replies with a friendly canned fallback, and contact/booking submissions are accepted (logged locally to `server/messages.jsonl` / `server/bookings.jsonl` in dev).

## Routes

| Route | Page |
| --- | --- |
| `/` | Homepage |
| `/about` | About, mission, facilities, gallery |
| `/doctors`, `/doctors/:slug` | Doctor listing and profiles |
| `/services`, `/services/:slug` | Services and treatment detail pages |
| `/book` | 8-step appointment booking (supports `?service=` and `?doctor=`) |
| `/consultation` | Telemedicine / online consultation |
| `/contact` | Contact, map, hours, form |
| `/patient` | Patient portal (demo data, working in-state actions) |
| `/admin` | Clinic admin dashboard (demo data, working in-state actions) |

## API

- `GET /api/health` - provider and database status flags
- `POST /api/chat` - `{ messages: [{ role, content }] }` -> `{ reply, provider }`
- `POST /api/contact` - contact form submission
- `POST /api/booking` - appointment booking, returns a booking reference

## Rebranding for a specialty

1. Brand, contact and hours: `src/config.js`
2. Doctors, services, testimonials, FAQs, facilities: `src/data.js`
3. Colors and typography tokens: top of `src/index.css`
4. Images: `public/images/` (full-resolution JPGs plus generated WebP variants at 320/640/1024/1600w; the `Img` component serves the right size via srcset, hero eager, everything else lazy-loaded). If you swap a photo, regenerate its `-320/-640/-1024/-1600.webp` variants to match.

## Performance notes

- Routes are code-split with React.lazy and preloaded on idle, so first load is small and navigation is instant.
- Page transitions are mount-only CSS animations; content never waits on an exit animation.
- Glass blur is reduced on desktop and removed on mobile (near-solid surfaces) to keep scrolling smooth.
5. Chatbot knowledge: `server/llm.js` system prompt

## Deploy

Import the project into Vercel as a Vite project (root directory `./`). `vercel.json` handles SPA rewrites while excluding `/api/`. Add the environment variables above in Vercel project settings, then redeploy.
