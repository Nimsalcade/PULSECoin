# PULSE

PULSE is a mobile-first, free-to-play synthetic crypto prediction market. It implements the PRD's core experience: one-second synthetic ticks, six UTC-aligned markets, LMSR UP/DOWN pricing, buy/sell positions, portfolio, rankings, and a visible fairness center.

> **Important:** PULSE and Demo USD are simulated. They have no cash value. There are no deposits, withdrawals, external price feeds, or crypto custody.

## Run locally

Requirements: Node.js 20.9 or newer and npm 10 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The Google button intentionally enters a local demo session so the complete new-user and trading flow can be tested without OAuth credentials. Each browser reload starts a clean $10,000 Demo USD simulation.

## Checks

```bash
npm test
npm run lint
npm run build
```

## Included API fixtures

* `GET /api/health` — service and server-clock status.
* `GET /api/markets/live` — all six live, UTC-aligned market definitions and lock states.
* `GET /api/proof` — development commitment/protocol fixture.

## Architecture boundary

This repository is a local-testing product slice. The UI does not claim its browser simulation is a production financial system. Before a public beta, replace browser session state with the PRD's PostgreSQL double-entry ledger, authenticated Fastify trade service, Redis realtime gateway, signed public-randomness adapters, KMS seed storage, object-storage proof bundles, and Google OIDC callback. The fairness and LMSR kernels are isolated in `lib/` and covered by deterministic tests so they can be shared with those services.
