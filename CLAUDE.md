# Pilot Buddy

Aviation career copilot — job tracker, digital logbook, weather, milestone progress.

## Stack

- Next.js 16 (App Router) + TypeScript
- Supabase (Postgres + Auth)
- Tailwind CSS v4
- Lucide icons
- Zustand for client state

## Architecture

- `src/app/` — pages and API routes
- `src/components/` — shared components (layout, ui, feature-specific)
- `src/lib/` — supabase client, utilities
- `src/types/` — shared TypeScript types
- `src/hooks/` — custom React hooks

## Lovable Workflow

This repo bridges Claude Code (backend/logic) and Lovable (frontend polish).

- Claude pushes to `main` via auto-push hook
- Lovable syncs from GitHub, redesigns UI, pushes to `lovable` branch
- Polling script checks for Lovable commits
- Claude merges and re-wires backend

## Key Files

- `.claude/scripts/auto-push.sh` — auto-commits and pushes after Claude edits
- `.claude/scripts/lovable-poll.sh` — polls for Lovable branch changes
- `.claude/settings.json` — hook config for auto-push

## Design

- Dark theme (zinc-950 bg, zinc-100 text)
- Teal accent (#14b8a6)
- Mobile-first, PWA-ready
- Future React Native app will share types and API routes
