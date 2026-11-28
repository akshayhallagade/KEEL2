# KEEL Feature Brainstorm

28 Nov 2026 · Live doc: https://claude.ai/artifact/7he55M4gMqA3eFRdSLNib3

## Core concept

KEEL is a personal life hub: every module writes into one shared timeline, and a single **Today** screen shows what matters right now.

- **One inbox for capture.** Type anything ("pay rent 5th", "read Atomic Habits", "save this link") and it lands in the right module.
- **One Today view.** Tasks, schedule, alarms, bills due, reading goal and hobby streaks on one screen.
- **Everything links to everything.** A task can link to a bookmark, an expense to a hobby.
- **Modules are plug-ins.** Each can be turned on or off.

## Modules

| Module                 | Core features                                                     | Later features                                                  | Plan                          |
| ---------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------- | ----------------------------- |
| Todos                  | Tasks, due dates, priorities, projects, recurring tasks, subtasks | Kanban, natural-language entry, Pomodoro                        | V1                            |
| Schedule               | Day, week, month views, events, tasks on time slots               | Calendar sync, time blocking                                    | V1                            |
| Alarms and reminders   | Reminders on tasks and events, recurring alarms, snooze           | Location reminders, smart wake-up                               | V1                            |
| Finances               | Expenses, income, categories, budget, recurring bills             | Statement import, savings goals, investments, EMIs, split bills | Second                        |
| Books and reading      | Library, page progress, notes and highlights                      | Yearly goal, ISBN scan, quotes                                  | Later                         |
| Bookmarks              | Links with tags, folders, search                                  | Browser extension, read-later, previews                         | Later                         |
| Hobbies                | Track any hobby, log sessions, streaks                            | Goals, progress photos, practice plans                          | Later                         |
| Habits                 | Daily habits, streaks, check-ins                                  | Stats, linked to hobbies                                        | Later                         |
| Notes and journal      | Quick notes, daily journal, mood                                  | Templates, gratitude log                                        | Later                         |
| Goals                  | Yearly and monthly goals broken into tasks                        | Progress dashboard                                              | Later                         |
| Health and fitness     | Workouts, water, sleep, weight                                    | Phone health sync                                               | Maybe                         |
| Meals and groceries    | Meal plan, grocery list, recipes                                  | Pantry tracking                                                 | Maybe                         |
| Learning and courses   | Courses, progress, certificates                                   | Flashcards                                                      | Maybe                         |
| Subscriptions          | Recurring subscriptions, renewal dates                            | Cancel reminders                                                | Maybe (inside Finances)       |
| Documents vault        | IDs, warranties, insurance with expiry reminders                  | Encryption, OCR                                                 | Maybe                         |
| Contacts and birthdays | Birthdays, anniversaries, gift ideas                              | Relationship notes                                              | Maybe                         |
| Travel                 | Trip plans, packing lists, itinerary                              | Expense link to Finances                                        | Maybe                         |
| Media watchlist        | Movies, shows, games                                              | Ratings                                                         | Maybe                         |
| Passwords              | —                                                                 | —                                                               | Drop (use a password manager) |

## Cross-module features

Today dashboard · quick capture · global search · shared tags and links · one notification system · offline + sync · weekly review stats · data export (JSON/CSV) · light and dark themes · app lock (PIN/fingerprint) · AI assistant (later).

## Decisions

- **Finances:** comes second, right after version one.
- **Platform:** web first, then Android.
- **Users:** single user for now, with accounts from the start.
- **Offline and sync:** must work fully offline and online, syncing automatically.
- **Imports:** none. Focus on building the best product first.
- **Currency:** multi-currency; each user picks a default in Settings.
