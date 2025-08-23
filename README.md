# VisionAI - Stock Analysis Platform

## Architecture Overview

This application uses a **hybrid architecture** to optimize performance and development experience:

### Frontend (Vercel)

- **Next.js 15** with App Router
- **TypeScript** with strict mode
- **Tailwind CSS** for styling
- Deployed on Vercel for optimal performance

### Backend (Railway/Render)

- **Python FastAPI** application
- **PostgreSQL** database for historical data storage
- **Alpaca API** integration for stock data
- **Redis** caching for sub-second response times

### Data Flow

1. User requests stock data (e.g., AAPL)
2. Next.js API routes proxy requests to Python backend
3. Python backend checks PostgreSQL for cached daily data
4. If data is missing/stale → fetch from Alpaca API → store in DB
5. Return data to frontend (< 5s for API calls, < 1s for cached data)

### API Structure

```
Frontend API Routes (Next.js)
├── /api/stocks/[ticker]/daily → Python backend proxy
├── /api/stocks/[ticker]/technical → Python backend proxy
└── /api/auth/* → Next.js authentication

Python Backend (FastAPI)
├── /stocks/{ticker}/daily → Historical daily data
├── /stocks/{ticker}/technical → Technical indicators
└── /health → Service health check
```

---
Error opening file: vim/_editor.lua:0: nvim_exec2()[1]..BufEnter Autocommands for "*": Vim(append): Error running markdownlint: ENOENT: no such file or directory
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

TODO:

- Set up header for dashboard that shows active ticker search, and navbar. maybe on or the other or both.
- set up backend to start showing things on the technical page.

## Frontend (Vercel)

-
