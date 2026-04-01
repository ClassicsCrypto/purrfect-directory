# purrfect.directory

**Every corner of Web3. One place.**

A comprehensive Web3 directory featuring curated listings, NFT collector leaderboards, and powerful comparison tools. Built with Next.js 14, TypeScript, GSAP animations, and AI-powered enrichment.

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript + TailwindCSS v4
- **Animations**: GSAP + ScrollTrigger + Framer Motion
- **AI/LLM**: Anthropic Claude (claude-3-5-sonnet-20241022)
- **Data Sources**: FireCrawl API, Dune Analytics API, OpenSea API
- **Deployment**: Vercel
- **Database**: Notion API for feedback

## Setup

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Run development server
npm run dev
```

## Data Pipeline

```bash
# Run all 7 steps sequentially:
npx ts-node scripts/pipeline/step-1-extract.ts
npx ts-node scripts/pipeline/step-2-normalize.ts
npx ts-node scripts/pipeline/step-3-verify.ts
npx ts-node scripts/pipeline/step-4-enrich.ts
npx ts-node scripts/pipeline/step-5-images.ts
npx ts-node scripts/pipeline/step-6-tags.ts
npx ts-node scripts/pipeline/step-7-coverage.ts
```

## Leaderboard Computation

```bash
# Compute conviction scores (reads CSV at C:\Users\HENRI\.openclaw\workspace\opensea-data\dune_global_collectors_v2.csv)
npx ts-node scripts/leaderboard/compute-conviction.ts

# Compute IP scores
npx ts-node scripts/leaderboard/compute-ip-scores.ts
```

## Autoresearch Loops

```bash
# Run optimization loops
npx ts-node scripts/autoresearch/run-loop.ts --loop <1-5> --iterations <count>

# Example: Optimize enrichment prompts
npx ts-node scripts/autoresearch/run-loop.ts --loop 1 --iterations 30
```

## Cron Jobs (OpenClaw Configuration)

- **Weekly leaderboard refresh** (Sunday 2am ET): `compute-conviction.ts`
- **Weekly IP scores refresh** (Sunday 3am ET): `compute-ip-scores.ts`
- **Weekly enrichment tuning** (Monday 1am ET): `run-loop.ts --loop 1 --iterations 30`
- **Weekly SEO tuning** (Wednesday 1am ET): `run-loop.ts --loop 4 --iterations 30`

## Project Structure

```
├── data/seed/              # 10 category JSON files (exchanges, nft-ips, games, etc.)
├── data/enriched/          # AI-processed listings
├── data/leaderboard/       # collectors.json (25k), ips.json (20)
├── scripts/pipeline/       # 7-step enrichment pipeline
├── scripts/leaderboard/    # Conviction & IP score computation
├── scripts/autoresearch/   # Iterative LLM optimization loops
├── src/app/                # Next.js pages (homepage, directory, leaderboard, API routes)
├── src/components/         # React components
└── src/lib/                # Utilities (scoring, anthropic, dune, opensea, firecrawl, seo, notion)
```

## Key Features

### Conviction Score Algorithm
Ranks 25,000 NFT collectors on a 0-1000 scale:
- Net USD spent (30%)
- Diamond hands / never sold (25%)
- Low sell ratio (20%)
- Transaction volume (15%)
- Identity: ENS + Twitter + bio (10%)

**Tiers**: Legendary 🌕, Curator 🌔, Collector 🌓, Observer 🌒, Lurker 🌑

### Animated Homepage
GSAP-powered "Chaos to Clarity" hero: 30 floating Web3 logos that organize into a grid on scroll.

### 10 Categories
Exchanges, NFT IPs, Games, Metaverses, Analytics, Events, Dev Resources, Gambling, Wallets, Bridges

### IP Scores
Top 20 NFT projects ranked by 7 metrics: diamond hands %, collector quality, hold duration, gini coefficient, collector flow, builder velocity, community depth.

## License

MIT
