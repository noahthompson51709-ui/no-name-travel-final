# No Name Travel

A travel platform: share in-the-moment photos, drop custom map pins, plan trips, chat with an AI travel guide, shop essentials, take the traveler quiz, and learn local phrases.

---

## What's included

| Page | Feature |
|------|---------|
| `/feed` | BeReal-style social photo feed |
| `/map` | Interactive Mapbox map with custom pins |
| `/trips` | Trip planner with calendar |
| `/assistant` | AI travel chatbot (powered by Claude) |
| `/shop` | Product essentials + vacation packages |
| `/quiz` | Traveler personality quiz |
| `/lessons` | AI-generated local language phrases |

---

## Setup

### 1. Copy the environment file
```bash
cp .env.local.example .env.local
```

Then fill in your two keys in `.env.local`:

**Anthropic API key** (for the AI chatbot)
- Go to https://console.anthropic.com
- Create an account and generate an API key
- Paste it as `ANTHROPIC_API_KEY=sk-ant-...`

**Mapbox token** (for the interactive map)
- Go to https://account.mapbox.com
- Copy your default public token (starts with `pk.`)
- Paste it as `NEXT_PUBLIC_MAPBOX_TOKEN=pk.eyJ...`

### 2. Install dependencies
```bash
npm install
# or
pnpm install
```

### 3. Run locally
```bash
npm run dev
```

Open http://localhost:3000

---

## Deploy to Vercel (free)

Vercel is the easiest way to deploy this — it's made by the same team as Next.js.

### Step 1 — Push to GitHub
1. Go to https://github.com and create a new repository
2. In your project folder, run:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/no-name-travel.git
git push -u origin main
```

### Step 2 — Deploy on Vercel
1. Go to https://vercel.com and sign in with GitHub
2. Click **"Add New Project"**
3. Select your `no-name-travel` repo
4. Click **"Deploy"** — Vercel auto-detects Next.js

### Step 3 — Add environment variables on Vercel
1. In your Vercel project, go to **Settings → Environment Variables**
2. Add both variables:
   - `ANTHROPIC_API_KEY` → your Anthropic key
   - `NEXT_PUBLIC_MAPBOX_TOKEN` → your Mapbox token
3. Click **Save**, then go to **Deployments** and redeploy

Your site will be live at `https://your-project.vercel.app` 🎉

---

## Tech stack

- **Next.js 16** — React framework
- **Tailwind CSS v4** — Styling
- **shadcn/ui** — UI components
- **Mapbox GL JS** — Interactive map
- **Anthropic Claude** — AI travel chatbot
- **Vercel** — Deployment
