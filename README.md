# Wandr — AI Travel Planner

An AI-powered travel planning app built with Next.js and Google Gemini (free!).

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Get your FREE Gemini API key**
   - Go to https://aistudio.google.com/apikey
   - Sign in with Google → click "Create API Key"
   - No credit card required!

3. **Add your API key**
   ```bash
   cp .env.example .env.local
   # Edit .env.local and paste your Gemini API key
   ```

4. **Run locally**
   ```bash
   npm run dev
   # Open http://localhost:3000
   ```

## Deploy to Vercel

### Option A — Vercel Dashboard (easiest)
1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new → Import your repo
3. Under **Environment Variables**, add:
   - Key: `GEMINI_API_KEY`
   - Value: your key from https://aistudio.google.com/apikey
4. Click **Deploy** 🎉

### Option B — Vercel CLI
```bash
npm install -g vercel
vercel
vercel env add GEMINI_API_KEY
```

## Free Tier Limits (Gemini 2.0 Flash)
- 15 requests/minute
- 1,000+ requests/day
- No credit card, never expires

## Tech Stack
- **Framework**: Next.js 14 (Pages Router)
- **AI**: Google Gemini 2.0 Flash (free tier)
- **Styling**: CSS Modules + Google Fonts
- **Deployment**: Vercel Edge Functions
