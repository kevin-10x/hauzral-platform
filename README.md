# Hauzral Cloud — Platform Engineering Console

A Next.js app that automates the "create an application" workflow described in the
Hauzral Platform Engineering plan (Phases 3–6). Define an application once, then watch
it move through:

1. **Phase 3 — Cloud Infrastructure & Operations**: containerize, deploy to Kubernetes, wire
   up monitoring/logging/alerts, configure backups & security.
2. **Phase 4 — AI Operations & Intelligent Automation**: attach the AI monitoring agent,
   run predictive failure analysis, AI code/deployment review.
3. **Phase 5 — Multi-Tenant SaaS Platform**: provision tenancy, attach billing/subscription,
   publish the customer portal.
4. **Phase 6 — Enterprise Architecture & Global Scale**: register with the API gateway,
   roll out across regions, go live.

Each stage streams a simulated pipeline log, then shows a result card (infrastructure
dashboard, AI recommendation, customer portal preview, global region map) modeled on the
mockups in the original plan. Finished applications are saved (in the browser, via
`localStorage`) and listed on the console's dashboard with live-looking metrics.

> This is a front-end simulation of the automation — it doesn't call real Docker/Kubernetes/
> AI APIs. It's built so the workflow, screens, and pipeline structure can be tested and
> iterated on before wiring in real infrastructure providers.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel (for testing)

**Option A — GitHub + Vercel dashboard (recommended)**

1. Push this folder to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Hauzral Cloud console"
   git branch -M main
   git remote add origin https://github.com/<your-username>/hauzral-platform.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Leave the defaults — Vercel auto-detects Next.js. Click **Deploy**.
4. You'll get a `*.vercel.app` URL you can share for testing.

**Option B — Vercel CLI**

```bash
npm install -g vercel
vercel
```

Follow the prompts (link or create a project). Running `vercel` again after changes
redeploys; `vercel --prod` promotes to your production URL.

No environment variables are required — everything in this console runs client-side.

## Where to plug in real automation later

- `lib/stages.ts` — the pipeline definition (phases, steps, log copy). Swap the log
  lines for real `await fetch(...)` calls to your Docker/Kubernetes/CI APIs.
- `lib/store.ts` — currently `localStorage`. Replace with calls to `/api/*` routes backed
  by Postgres (matching the `Organizations` / `Tenants` / `Subscriptions` schema in the
  Phase 5 plan) when you're ready to persist server-side.
- `components/PhaseResult.tsx` — the four result cards; wire these to real metrics once
  Prometheus/Grafana (Phase 3) and the AI Operations Agent (Phase 4) are live.
