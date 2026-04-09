# Quickboo — Workspace Root

## Overview

This is a pnpm monorepo. All source code lives inside the `quickboo/` directory.

## Project Location

The actual project is at `quickboo/`. See `quickboo/replit.md` for full project documentation.

## Stack

- **Monorepo tool**: pnpm workspaces (root at `quickboo/`)
- **Node.js version**: 24
- **Package manager**: pnpm
- **Frontend**: React 19 + Vite + Tailwind CSS 4 (port 5000 in dev)
- **Backend**: Express 5 API server (port 8080 in dev)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod, drizzle-zod
- **API codegen**: Orval (from OpenAPI spec)

## Dev Workflow

The "Start application" workflow runs both services:
- API server: `PORT=8080 pnpm --filter @workspace/api-server run dev`
- Dashboard: `PORT=5000 BASE_PATH=/ pnpm --filter @workspace/dashboard run dev`

The Vite dev server proxies `/api/*` requests to `http://127.0.0.1:8080`.

## Key Commands (run from `quickboo/`)

- `pnpm install` — install all workspace dependencies
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server
- `pnpm --filter @workspace/dashboard run dev` — run dashboard

## Deployment

- Target: autoscale
- Build: `cd quickboo && CI=true pnpm install --frozen-lockfile && pnpm run build`
- Run: `cd quickboo && PORT=5000 BASE_PATH=/ node artifacts/api-server/dist/index.mjs`

## Database

Uses Replit's built-in PostgreSQL. `DATABASE_URL` env var is set automatically.
Schema is managed with Drizzle ORM in `quickboo/lib/db/`.
