# MarketState

## Table of Contents

- [Tech Stack](#tech-stack)
- [Overview](#overview)
- [Requirements](#requirements)
- [API](#api)
- [Data Flow](#data-flow)
- [High-Level Design](#high-level-design)
- [Deep Dive](#deep-dive)

## Tech Stack

- Next.js
- TypeScript
- React
- Git
- Figma

## Overview

MarketState is a cryptocurrency market cap tracking application inspired by platforms like CoinGecko and CoinMarketCap.

It brings together live market tables, trending coins and NFTs, spot exchanges, a market dominance heatmap, coin detail pages, and a personal watchlist in one place.

## Requirements

### Functional

- **FR-1:** Display an interactive market dominance heatmap for top cryptocurrencies.
- **FR-2:** Maintain a customizable watchlist for tracking selected coins.
- **FR-3:** List the most popular cryptocurrencies by category, trending coins and NFTs, and top spot exchanges.
- **FR-4:** View detailed information for any coin, including price charts, market stats, supply data, links, and active exchange markets.

### Non-Functional

- **NFR-1:** Keep p99 response latency <= 200ms even though data comes from third-party APIs (CoinGecko, CoinMarketCap, and Alternative.me).
- **NFR-2:** Design an intuitive interface that keeps dense market data easy to read.

## API

<details open>
<summary><code>GET /currencies/:slug</code> - Full coin details</summary>

Fetches detailed data for a coin by its CoinGecko slug, including categories, description, official links, market metrics, 7-day sparkline prices, and exchange tickers.

**REQUEST**

```http
GET /currencies/bitcoin
```

**RESPONSE (`200 OK`)**

```ts
{
  id: string;
  symbol: string;
  name: string;
  categories: string[];
  description: LocalizedText;
  links: CoinLinks;
  image: CoinImage;
  last_updated: string;
  market_cap_rank: number;
  market_data: MarketData;
  tickers: Ticker[];
}
```

</details>

<details>
<summary><code>GET /</code> - Category-filtered coin listing</summary>

Returns the top 250 cryptocurrencies filtered by an optional category query parameter (such as layer-1, layer-2, or meme-token), alongside global market metrics, Fear & Greed index, and trending coins and NFTs.

**REQUEST**

```http
GET /?category=layer-1
```

**RESPONSE (`200 OK`)**

```ts
Array<{
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  price_change_percentage_1h_in_currency: number;
  price_change_percentage_24h: number;
  price_change_percentage_7d_in_currency: number;
  circulating_supply: number;
  sparkline_in_7d: Sparkline;
}>;
```

</details>

<details>
<summary><code>GET /exchanges</code> - Top spot exchanges</summary>

Fetches the top spot cryptocurrency exchanges ranked by 24h volume from CoinMarketCap, including supported fiats, weekly visits, and official links.

**REQUEST**

```http
GET /exchanges
```

**RESPONSE (`200 OK`)**

```ts
Array<{
  id: number;
  exchange_rank: number;
  name: string;
  slug: string;
  logo: string;
  fiats: string[];
  urls: ExchangeUrls;
  spot_volume_usd: number;
  weekly_visits: number;
}>;
```

</details>

<details>
<summary><code>GET /heatmap</code> - Market dominance heatmap</summary>

Combines global market cap data from CoinMarketCap with top coin data from CoinGecko to calculate dominance shares for the top 10 coins plus the remaining market.

**REQUEST**

```http
GET /heatmap
```

**RESPONSE (`200 OK`)**

```ts
Array<{
  id?: string;
  symbol: string;
  name?: string;
  dominance: number;
  currentPrice?: number;
  change_percentage_24h?: number;
  market_cap?: number;
  total_volume?: number;
}>;
```

</details>

## Data Flow

### Home Page Request & Caching Pipeline

**Trigger:** User opens the home page (GET /?category=layer-1)

```mermaid
sequenceDiagram
    autonumber
    participant Client as Client (Browser)
    participant CDN as Vercel CDN (Edge Network)
    participant Cache as Edge Cache (PoP Store)
    participant Lambda as Lambda Function (Next.js Server)
    participant External as External APIs (CG / CMC / Alt.me)

    Client->>CDN: GET /?category=layer-1
    CDN->>Cache: Lookup route

    alt Cache Hit
        Cache-->>CDN: Cached HTML / RSC
        CDN-->>Client: 200 OK (< 50ms)
    else Cache Miss
        Cache-->>CDN: Cache miss
        CDN->>Lambda: Invoke SSR handler
        Lambda->>External: Fetch market data
        External-->>Lambda: Raw payloads
        Lambda->>Lambda: Filter & render
        Lambda-->>CDN: HTML + Cache-Control
        CDN--)Cache: Store in cache
        CDN-->>Client: 200 OK (HTML / RSC)
    end
```

1. The browser sends the home page request to the nearest Vercel edge PoP.
2. Vercel CDN checks the edge cache using the route and category key.
3. On a cache hit, the edge cache returns the stored page payload immediately to the CDN.
4. Vercel CDN responds directly to the client with zero Lambda invocations.
5. No fresh entry exists for this route in the edge cache.
6. Vercel CDN forwards the cache miss to the Next.js serverless Lambda function.
7. Lambda queries CoinGecko, CoinMarketCap, and Alternative.me for coins, trending items, global metrics, and Fear & Greed data.
8. The external APIs return the raw cryptocurrency, global market, and sentiment responses.
9. Lambda validates the category, filters incomplete records, and server-renders the page sections.
10. Lambda returns the rendered response along with cache headers to Vercel CDN.
11. Vercel CDN stores the rendered response in the edge cache for subsequent requests.
12. Vercel CDN delivers the rendered home page to the client.

## High-Level Design

Five core components work together to satisfy the functional requirements.

```mermaid
flowchart LR
    Client["Client (Browser / UI)"]

    subgraph Vercel["Vercel Platform"]
        direction TB
        CDN["Vercel CDN (Edge Network)"]
        Cache["Edge Cache (PoP Store)"]
        Lambda["Lambda Function (Next.js Server)"]
    end

    External["External APIs (CG / CMC / Alt.me)"]

    Client -->|HTTPS| CDN
    CDN -.->|HTML / RSC| Client

    CDN -->|Lookup / Write| Cache
    Cache -.->|Hit / Miss| CDN

    CDN -->|Cache Miss| Lambda
    Lambda -.->|Rendered Page| CDN

    Lambda -->|REST Calls| External
    External -.->|Market JSON| Lambda
```

_High-level component architecture connecting the browser client to crypto data providers through Vercel._

### Client (`Presentation Layer`)

Renders the home market table, trending coins and NFTs, spot exchanges, dominance heatmap, coin detail pages, and personal watchlist.

- Displays sortable, customizable tables for coins, exchanges, and watchlist items stored in local browser state.
- Renders interactive price charts, sparklines, and dominance heatmap tiles.

### Vercel CDN (`Edge Routing & Delivery`)

Serves frontend assets and routes incoming page requests into the Vercel platform.

- Terminates HTTPS and delivers static frontend bundles to the browser.
- Checks the edge cache before forwarding cache misses to serverless handlers.

### Edge Cache (`PoP Response Cache`)

Stores rendered responses at Vercel edge locations for repeat page and category requests.

- Returns cached responses to the CDN on cache hits.
- Stores newly rendered responses written by the CDN after a cache miss.

### Lambda Function (`Next.js Server & BFF`)

Aggregates multiple third-party crypto APIs on the server so the client never handles API keys or multi-provider data merging.

- Validates route parameters and fetches coin listings, coin details, exchanges, global metrics, and Fear & Greed data.
- Computes market dominance shares for the heatmap and server-renders pages with React Suspense.

### External APIs (`Crypto Data Providers`)

Three external data sources supply market prices, exchange rankings, and sentiment metrics.

- CoinGecko provides coin lists, coin detail profiles, sparklines, and trending coins and NFTs.
- CoinMarketCap provides global market metrics and spot exchange rankings, while Alternative.me supplies the Fear & Greed index.

## Deep Dive

### Keeping p99 Latency <= 200ms Across Multiple Crypto APIs

#### Problem

Pages like Home and Heatmap combine data from CoinGecko, CoinMarketCap, and Alternative.me. Fetching all of these live on every request adds unpredictable external latency and quickly hits free-tier rate limits.

- A single page render can depend on multiple external API calls across three providers.
- Strict upstream rate limits prevent both uncached per-request fetches and full static generation at build time.

#### Solution

Layer Vercel's edge cache with Stale-While-Revalidate (SWR) in front of Next.js server rendering, backed by Next.js's 24-hour Data Cache (`revalidate: 86400`) and a 60-minute client router cache.

- Fresh edge cache hits return directly from the nearest Vercel edge PoP in ~20-50ms without running a Lambda.
- Stale entries are served immediately while a Lambda refreshes the page in the background.
- On cache misses, the Next.js server reuses 24-hour cached fetch results and streams sections with React Suspense so the page shell appears quickly.

```mermaid
flowchart LR
    Req["Incoming Request (GET /, /currencies)"] --> Edge["Vercel Edge Cache (Lookup Route Key)"]

    Edge -.->|Fresh| Fresh["Serve from Edge PoP (~20-50ms, Zero Lambda Calls)"]
    Edge -.->|Stale| Stale["Stale-While-Revalidate (Instant Stale Hit + Async Refresh)"]
    Edge -->|Miss| Miss["Lambda -> Crypto APIs (24h Data Cache + SSR Render)"]

    Stale -.->|Async Revalidate| Miss

    Fresh -.-> Resp["Client Response (200 OK, Warm Edge)"]
    Stale -.-> Resp
    Miss -.-> Resp
```

_Edge cache decision flow for fresh hits, background revalidation, and Lambda cache misses._

> **Tradeoffs:** A 24-hour upstream revalidation window and Stale-While-Revalidate mean displayed prices and coin details can briefly lag behind live exchange feeds (and coin detail pages can momentarily differ from the home table), in exchange for staying within API rate limits and keeping p99 latency under 200ms.

### Designing an Intuitive Interface for Dense Market Data

#### Problem

Cryptocurrency trackers display prices, 1h/24h/7d changes, market cap, volume, circulating supply, sparklines, dominance shares, and exchange pairs. Showing all of these numbers without clear hierarchy quickly becomes hard to read.

#### Solution

Designed all five desktop and mobile screens up front in Figma, taking cues from CoinGecko and CoinMarketCap so familiar market patterns stay easy to scan.

- The home page places global metrics, the Fear & Greed gauge, and trending coins and NFTs above a customizable, category-filtered coin table.
- Separate pages keep spot exchanges, the dominance heatmap, and the personal watchlist focused instead of crowding one view.
- Coin detail pages group interactive price charts, market stats, supply metrics, links, and active exchange tickers into clear sections.

![MarketState desktop and mobile interface mockups designed in Figma](./design.webp)

_Figma mockups for the home page, coin details, exchanges, heatmap, and watchlist on desktop and mobile._
