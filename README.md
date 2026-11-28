# KEEL

Your whole life, one place. A personal app for todos, schedule, reminders and alarms, with finances, reading, bookmarks and hobbies to follow. Works offline and syncs when online.

- Plan: [docs/02-technical-plan.md](docs/02-technical-plan.md)
- Design system: [docs/03-design-system.md](docs/03-design-system.md)
- Feature list: [docs/01-feature-brainstorm.md](docs/01-feature-brainstorm.md)
- Logo: [brand/logo](brand/logo)

Status: milestone 1 (Foundation) done. Run `pnpm install`, then `pnpm dev`.

## Commands

| Command                     | What it does                                                   |
| --------------------------- | -------------------------------------------------------------- |
| `pnpm dev`                  | Start the web app at http://localhost:5173                     |
| `pnpm build`                | Typecheck and build the PWA into `apps/web/dist`               |
| `pnpm preview`              | Serve the built app (service worker active, test offline here) |
| `pnpm test`                 | Run Vitest                                                     |
| `pnpm lint` / `pnpm format` | ESLint / Prettier                                              |
