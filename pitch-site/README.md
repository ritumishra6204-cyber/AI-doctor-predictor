# AI Doctor Assistant — Pitch Site

A standalone, static Next.js landing page for funding/investor conversations.
No backend dependency — deploys to Vercel with zero configuration.

## What it is

A one-page site making the case that this isn't a mockup: real stats (10
phases, 93 endpoints, a real disaster-recovery drill), a phase-by-phase
feature grid, and an honest "what's real vs. what's simulated" section
pulled directly from the main project's own testing notes.

## Design

Reuses the main platform's brand (blue healthcare palette, Lexend/Inter/IBM
Plex Mono, the "Pulse Rule" ECG motif) for consistency, extended into a
**Vitals Spine** — a continuous heartbeat trace running down the page, with
each section as a labeled reading on the same monitor. One signature
element, kept restrained everywhere else.

## Deploy to Vercel

**Option A — Vercel CLI (fastest):**
```bash
cd pitch-site
npm install -g vercel
vercel
```
Follow the prompts (link/create a project, accept defaults). Vercel
auto-detects Next.js — no config needed.

**Option B — GitHub + Vercel dashboard:**
1. Push this repo (or just the `pitch-site/` folder as its own repo) to GitHub
2. Go to vercel.com/new, import the repo
3. If deploying the whole monorepo, set Root Directory to `pitch-site`
4. Deploy — no environment variables needed

## Running locally

```bash
npm install
npm run dev
```

## Before sending to investors

- Replace `founders@example.com` in `components/CTAFooter.tsx` with a real
  contact address
- Consider connecting a real domain in Vercel Project Settings → Domains
