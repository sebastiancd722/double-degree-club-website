# Double Degree Club Website (Vite + React)

Static frontend site built with Vite + React (TypeScript). No API keys required.

## Run locally

**Prerequisites:** Node.js (18+ recommended)

1. Install dependencies
   - `npm install`
2. Start the dev server
   - `npm run dev`
3. Build for production (optional)
   - `npm run build`
4. Preview the production build (optional)
   - `npm run preview`

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel: **New Project** → import the repo.
3. Vercel should auto-detect **Vite**. If it asks:
   - Build Command: `npm run build`
   - Output Directory: `dist`

## Security note

Do not put private API keys in frontend code. If you ever need an API (Gemini/OpenAI/etc.), call it from a Vercel Serverless Function under `/api/*` so the key stays server-side.
