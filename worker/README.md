# Lernova AI Worker

Only two explicitly allowlisted providers are used: Groq Free (`openai/gpt-oss-120b`) and Gemini API Free (`gemini-2.5-flash`). Groq is primary; Gemini is fallback on quota, transient, authorization or network errors. There is no paid-provider route, client-controlled model, billing upgrade, or paid fallback. If both Free tiers are unavailable, the endpoint returns 503.

## Setup

1. Create a Groq API key and keep its account on the Free plan: https://console.groq.com/keys
2. Create a Gemini API key in Google AI Studio. Use a project with no Cloud Billing account attached: https://aistudio.google.com/apikey
3. Install Node.js 20+ and Wrangler.
4. From this directory run `npx wrangler secret put GROQ_API_KEY` and `npx wrangler secret put GEMINI_API_KEY`.
5. Set `ALLOWED_ORIGINS` to the exact deployed website origin (not *), then run `npx wrangler deploy`.
6. Add `VITE_LERNOVA_AI_URL=https://YOUR-WORKER.workers.dev` to the frontend build environment and rebuild.

Local development: copy `.dev.vars.example` to `.dev.vars`, fill in keys locally, then `npx wrangler dev`.

Free-tier quotas are controlled by providers and can change. Google may use data sent on its Free tier to improve products; do not send sensitive personal data. CORS is not authentication; add Cloudflare rate limiting before public launch. No keys belong in the frontend or Git repository.
