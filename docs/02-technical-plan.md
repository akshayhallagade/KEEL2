# KEEL Technical Plan

28 Nov 2026 · Live doc: https://claude.ai/artifact/13hQSHdbFo8K6A8dmmy9iw

KEEL version one is an installable web app that works fully offline, stores data on the device first, and syncs to a cloud database when online.

## Recommended stack

| Layer                       | Choice                                                | Why                                                                            |
| --------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------ |
| Language                    | TypeScript                                            | One language across UI, data and sync code                                     |
| UI framework                | React + Vite                                          | Fast dev server, huge ecosystem, no server rendering needed for a personal app |
| Routing                     | TanStack Router                                       | Type-safe routes for every module's screens                                    |
| Styling                     | Tailwind CSS with KEEL design tokens as CSS variables | The design system maps directly to tokens; light and dark come for free        |
| Installable + offline shell | PWA via vite-plugin-pwa                               | App installs from the browser and opens with no internet                       |
| Local database              | SQLite in the browser (PowerSync web SDK)             | Real SQL queries on the device, data survives reloads                          |
| Sync                        | PowerSync                                             | Syncs local SQLite with Postgres in both directions, queues offline writes     |
| Backend                     | Supabase (Postgres, Auth, row-level security)         | Managed database and sign-in, free tier is enough for one user                 |
| Validation                  | Zod                                                   | One schema checks forms, local writes and server data                          |
| Dates and repeats           | date-fns + rrule                                      | Recurring tasks, routines and reminders                                        |
| Testing                     | Vitest (logic) + Playwright (screens, offline mode)   | Playwright can simulate going offline                                          |
| Hosting                     | Netlify or Vercel (decide after the build)            | Static hosting for the web app, free for this size                             |
| Phone app (later)           | Capacitor wrapping the same web app                   | Reuses all code, adds real native alarms and notifications                     |

## How it fits together

```
YOUR BROWSER (works offline)              CLOUD (when online)
KEEL web app (React, PWA)      <-- notification --  Reminder sender (Supabase function, Web Push)
   | reads, writes
Local SQLite database          <-- changes down ---  PowerSync service
   | new changes                                       ^ change stream
Upload queue                   --- uploads ------->  Supabase (Postgres, Auth, RLS)
```

The screens only ever talk to the local database. Everything on the right can be unreachable and the app still works; it catches up when the connection returns.

## Backend and database

- **Supabase** is the backend: managed Postgres (source of truth), Auth (email/Google, JWTs also used by PowerSync), row-level security (`user_id = auth.uid()`), Edge Functions (TypeScript/Deno) for cloud-only jobs like the reminder push sender, Storage for photos, SQL migrations in `backend/supabase/migrations`.
- **On the device:** SQLite via PowerSync holds the user's data, so the app never waits on the network.
- A custom API service (`backend/api`) can be added later against the same Postgres if needed (AI features, public launch).

## Offline and sync

1. **Every write goes local first.** Adding a task writes to SQLite instantly and the screen updates from that.
2. **Writes queue for upload.** PowerSync records each change in an upload queue that survives closing the tab.
3. **Upload when online.** The queue sends changes to Supabase. If offline, it waits and retries.
4. **Download changes.** Changes from other devices stream down into local SQLite and the screen updates live.

Rules that keep sync safe:

- **IDs are made on the device** (UUID v7), so nothing waits for the server.
- **Every row has `updated_at`.** If the same field is edited on two devices, the later edit wins.
- **Deletes are soft** (`deleted_at`), so a delete can't be lost or undone by an old copy elsewhere.
- **Row-level security** means a user can only read and write their own rows.
- **Sync status is visible:** "All changes saved", "Saving…" or "Offline, changes will sync later".

## Data model

Every table has: `id` (UUID), `user_id`, `created_at`, `updated_at`, `deleted_at`.

| Table                                 | Key columns                                                                             | Module            |
| ------------------------------------- | --------------------------------------------------------------------------------------- | ----------------- |
| `profiles`                            | display name, timezone, `default_currency`, week start, time format, theme              | Settings          |
| `tasks`                               | title, notes, status, priority, due date, `project_id`, `parent_id` (subtasks), `rrule` | Todos             |
| `projects`                            | name, category, pinned, photo                                                           | Todos             |
| `events`                              | title, start, end, all-day, location, `rrule`                                           | Schedule          |
| `routines` + `routine_logs`           | name, schedule, steps; one log row per check-in                                         | Routines (later)  |
| `reminders`                           | `item_type`, `item_id`, `remind_at`, `rrule`, snoozed until                             | Shared            |
| `alarms`                              | label, time, days, sound, enabled                                                       | Alarms            |
| `tags` + `item_tags`                  | tag name and color; tag on any item                                                     | Shared            |
| `item_links`                          | from item, to item                                                                      | Shared            |
| `accounts`, `transactions`, `budgets` | `amount_minor` (integer), `currency` (ISO code), category, date                         | Finances (second) |

Money is an **integer in minor units plus a currency code** (49900 + INR = ₹499.00), never a float.

## Alarms and reminders on the web

- **Tab open:** in-app alert with sound plus a browser notification.
- **Tab closed, online:** a Supabase scheduled function sends Web Push at `remind_at` (Chrome, Edge, Firefox; iPhone only if installed to home screen).
- **Tab closed, offline:** nothing can fire; missed reminders show on next open.
- **Android app later:** Capacitor local notifications ring on the device, even offline.

## Project folder

`F:\Important\Akshay's important\Projects\KEEL2`, one monorepo: `apps/web`, `apps/android`, `packages/core`, `packages/ui`, `backend/supabase`, `backend/api`, `brand/logo`, `design`, `docs`. Inside `apps/web/src`, code is grouped by module.

## Version one build order

1. **Foundation.** Workspace, Vite + React + TypeScript, design tokens, app shell, PWA install.
2. **Data and sync.** Supabase project, sign-in, tables with RLS, PowerSync, sync status indicator. Test: add data offline, reconnect, see it in a second browser.
3. **Settings.** Profile, timezone, default currency, theme.
4. **Todos.** Tasks, projects, subtasks, priorities, due dates, recurring tasks, quick add.
5. **Schedule.** Day, week and month views, events, drag a task onto a time slot.
6. **Reminders and alarms.** Reminders on tasks and events, alarm list, in-app alerts, Web Push.
7. **Today dashboard.** Today's tasks, schedule and reminders on one screen.
8. **Polish.** Search, keyboard shortcuts, empty states, data export.

After version one: Finances, then Routines and Hobbies, Books, Bookmarks and the rest, one module at a time.

## Decisions

- Sync and backend: PowerSync + Supabase.
- Location: the KEEL folder above holds everything.
- Hosting: decide once the build is ready.
- Design: Calm direction, see `03-design-system.md`.
- Version one scope: Todos, Schedule, Reminders and alarms, Today, Settings.
