# KEEL

KEEL is a personal all-in-one life app: todos, schedule, reminders and alarms first, then finances, reading, bookmarks, hobbies and more. Owner: Akshay. Personal tool first, may launch publicly later.

## Read first

- `docs/02-technical-plan.md`: stack, architecture, sync rules, data model, build order. Follow it.
- `docs/03-design-system.md`: the Calm design system (tokens, type, components). All UI follows it.
- `docs/01-feature-brainstorm.md`: full module list and decisions.

## Decisions (do not re-litigate)

- Web first (installable PWA), then Android via Capacitor, custom backend only if needed later.
- Single user for now, with real accounts from the start.
- Must work fully offline and online. Every read and write goes to the local database; sync runs in the background.
- Stack: TypeScript, React + Vite, TanStack Router, Tailwind with CSS-variable tokens, PowerSync (SQLite in the browser) + Supabase (Postgres, Auth, row-level security, Edge Functions), Zod, date-fns + rrule, Vitest + Playwright.
- Multi-currency: money is an integer in minor units plus an ISO currency code. Never floats. Each user's default currency is set in Settings.
- Sync safety: client-generated UUID v7 ids, `updated_at` on every row (last write wins), soft deletes via `deleted_at`, RLS `user_id = auth.uid()`.
- Version one scope: Settings, Todos, Schedule, Reminders and alarms, Today. Finances comes second.
- No imports from other apps.
- Only the KEEL name and logo came from earlier files. Do not use any older "My Second Brain" or "Paper & Ink" designs.
- Hosting: decide after the first build.

## Folder layout

Repository and folder name: KEEL2 (the app itself is named KEEL).

```
apps/web        React + Vite web app (version one)
apps/android    Capacitor Android app (later)
packages/core   shared logic: schema, sync, dates, money, ids
packages/ui     shared components and design tokens
backend/supabase/migrations   SQL + RLS
backend/supabase/functions    reminder push sender
backend/api     custom backend, only if needed later
brand/logo      KEEL logo files
design/         design notes and exports
docs/           plans and decisions
```

Inside `apps/web/src`, group code by module: `today`, `todos`, `schedule`, `reminders`, `settings`.

## Build order (version one)

1. Foundation: pnpm workspace, Vite + React + TS app, design tokens, app shell, PWA.
2. Data and sync: Supabase project, auth, tables + RLS, PowerSync, sync status indicator.
3. Settings → 4. Todos → 5. Schedule → 6. Reminders and alarms → 7. Today → 8. Polish.

## Working rules

- Keep every KEEL file inside this folder.
- Never commit secrets: Supabase and PowerSync keys go in `.env.local` (gitignored).
- Web alarms only fire while the app is open or installed; don't promise more until the Android app.
