# CLAUDE.md — SocialHub Social Media Dashboard

## Project Overview

SocialHub is a multi-platform social media management dashboard built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**. It aggregates analytics for Facebook, Instagram, X/Twitter, YouTube, TikTok, and LinkedIn channels, with Shopify e-commerce integration. All UI text is in **Vietnamese**.

## Quick Reference

```bash
npm run dev          # Start dev server on :3000
npm run build        # Production build
npm run lint         # ESLint (next lint)
npm run type-check   # tsc --noEmit (strict mode)
```

Always run `npm run type-check` before committing — the project uses strict TypeScript.

## Architecture

```
app/                          # Next.js App Router pages (server components by default)
├── api/                      # REST API routes (channels CRUD, scraper, image proxy)
├── page.tsx                  # Overview dashboard
├── channels/page.tsx         # Channel explorer (client-heavy)
├── posts/page.tsx            # Posts table
├── revenue/page.tsx          # Revenue analytics + Shopify
└── managers/page.tsx         # Team/manager view
components/                   # Reusable UI components
├── charts/                   # Pure SVG chart components (Area, Bar, Donut, MultiLine)
├── ChannelsExplorer.tsx      # Main channels UI (client component)
├── ChannelForm.tsx           # Add/edit channel modal
└── ...                       # Cards, tables, layout
lib/
├── api/                      # ⭐ Adapter layer — UI calls these, swap mock→real here
│   ├── channels.ts           # getChannels(), getChannelById()
│   ├── posts.ts              # getPosts(), getRecentPosts(), createPost()
│   ├── stats.ts              # getDashboardStats() + 15 time-series/distribution fns
│   ├── shopify.ts            # Shopify store/product/order data
│   ├── brands.ts             # getBrands(), getManagers()
│   └── index.ts              # Re-exports all API functions
├── types.ts                  # All TypeScript interfaces (Channel, Post, Brand, Manager, etc.)
├── mock-data.ts              # Mock data for all entities and time series
├── utils.ts                  # formatNumber, formatCurrency, formatDate, platformMeta
├── channel-store.ts          # useUserChannels() hook — client-side CRUD via API
├── scrapers/                 # Web scrapers for YouTube, Instagram, TikTok, Facebook
│   ├── index.ts              # scrapeChannelByUrl() — platform detection + per-platform logic
│   └── parse-count.ts        # parseCount() ("15.2K"→15200), extractOgMeta()
└── server/                   # Server-only modules
    ├── auth.ts               # API key validation (x-api-key header), CORS helpers
    └── channel-db.ts         # File-based persistence (data/channels.json)
```

### Key Design Patterns

- **Adapter pattern** (`lib/api/`): All data access goes through adapter functions. Set `NEXT_PUBLIC_USE_MOCK=false` and swap implementations to use real APIs — UI code stays unchanged.
- **Server Components**: Pages are async server components that fetch data at render time.
- **Client Components**: Interactive UIs (`ChannelsExplorer`, `ChannelForm`, charts) are `"use client"`.
- **File-based persistence**: User-added channels stored in `data/channels.json` via `lib/server/channel-db.ts`. History snapshots created every 6+ hours.
- **Pure SVG charts**: All charts render SVG directly — no charting library dependency.

## Data Model (lib/types.ts)

Core types:
- `Platform`: `"facebook" | "instagram" | "twitter" | "youtube" | "tiktok" | "linkedin"`
- `Channel`: id, name, platform, handle, niche, followers, posts, views, likes, comments, shares, reach, engagementRate, connected, brandId, managerId, rpm, revenue
- `Post`: id, title, content, channelId, platform, status (`"published" | "scheduled" | "draft" | "failed"`), metrics
- `Brand`: id, name, description, color
- `Manager`: id, name, email, role, avatarColor, channelIds
- `DashboardStats`: Aggregated totals + percent-change fields for all metrics
- `TimeSeriesPoint`: { date, value } — used by most charts
- `MultiSeriesPoint`: { date, [key]: number } — multi-line charts
- `DistributionItem`: { label, value, color } — donut charts
- Shopify types: `ShopifyStore`, `ShopifyProduct`, `ShopifyOrder`

## API Routes

| Endpoint | Methods | Auth | Purpose |
|---|---|---|---|
| `/api/channels` | GET, POST | API key | List all / add channel (or bulk replace) |
| `/api/channels/[id]` | PUT, DELETE | API key | Update / remove a channel |
| `/api/import-channel` | POST | None | Scrape channel data from URL |
| `/api/proxy-image` | GET | None | Proxy external images (CORS bypass) |

Auth: `x-api-key` header checked against `API_KEY` env var. In dev mode, missing env var = no auth required.

## Environment Variables

See `.env.example`. Key vars:
- `NEXT_PUBLIC_USE_MOCK` — `true` to use mock data (default)
- `NEXT_PUBLIC_API_URL` — Base URL for API calls (optional, defaults to relative)
- `NEXT_PUBLIC_API_KEY` — API key sent with channel CRUD requests
- `API_KEY` — Server-side API key for route protection
- `SHOPIFY_STORE_DOMAIN` / `SHOPIFY_ADMIN_API_TOKEN` — Shopify integration
- `META_ACCESS_TOKEN` / `META_PAGE_ID` — Facebook/Instagram Graph API

## Conventions

### Code Style
- **TypeScript strict mode** — no `any` unless unavoidable
- **Path aliases**: `@/*` maps to project root (e.g., `@/lib/types`, `@/components/Sidebar`)
- **Tailwind CSS** for all styling — custom classes in `app/globals.css` (`.card`, `.btn-primary`, `.btn-ghost`, `.input`)
- **Brand colors**: `brand` / `brand-dark` / `brand-light` / `brand-bg` defined in `tailwind.config.ts` (indigo palette)
- **Vietnamese UI text** — all labels, descriptions, and dates use Vietnamese locale (`vi-VN`)
- **No external chart libraries** — charts are hand-written SVG components

### File Organization
- Pages go in `app/` using Next.js App Router conventions
- Reusable components go in `components/`
- Chart components go in `components/charts/`
- Data access functions go in `lib/api/` (adapter pattern)
- Server-only code goes in `lib/server/`
- Types shared across the app go in `lib/types.ts`

### Component Patterns
- Server components for data fetching (pages)
- Client components marked with `"use client"` for interactivity
- Props interfaces defined inline or in `lib/types.ts`
- Platform icons/badges use `platformMeta` from `lib/utils.ts`

### Number/Date Formatting
- `formatNumber(n)` → "4.1M", "2.3K", or plain number
- `formatCurrency(amount, currency)` → Vietnamese locale, no decimals
- `formatDate(iso)` → "DD/MM/YYYY"

## Deployment

Configured for **Vercel** (`vercel.json` present). Build command: `next build`. The `data/` directory is gitignored (runtime file storage for channels).
