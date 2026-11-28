# KEEL design system: Calm

Chosen 2026-11-28. Live canvas with every screen: https://claude.ai/artifact/XdZCghFAhvNX98Hubt6WpM

One blue accent, quiet neutrals, white cards with a 1px line on a soft grey ground. No shadows, no gradients, no emoji. Every color has a dark-mode pair.

## Color tokens

| Token              | Light   | Dark    | Use                                       |
| ------------------ | ------- | ------- | ----------------------------------------- |
| `--bg`             | #F7F8FA | #0E1320 | App ground                                |
| `--surface`        | #FFFFFF | #161C2C | Cards, sidebar, inputs                    |
| `--ink`            | #14213D | #E6EAF2 | Main text                                 |
| `--muted`          | #5B6577 | #98A2B5 | Secondary text, meta                      |
| `--line`           | #E3E7EE | #253049 | Card borders                              |
| `--divider`        | #EEF1F5 | #1E2639 | Row dividers                              |
| `--control-border` | #D5DBE5 | #2C3854 | Input and secondary-button borders        |
| `--accent`         | #2F6FEB | #5B8DEF | Primary buttons, links, checkboxes, focus |
| `--accent-strong`  | #1F4FB0 | #8FB1F5 | Accent text on soft accent                |
| `--accent-soft`    | #EAF1FE | #1B2846 | Active nav, highlighted rows              |
| `--success`        | #1E8E5A | #4CC38A | "All changes saved", done states          |
| `--warning`        | #B26A00 | #F0B357 | Offline, medium priority                  |
| `--danger`         | #C93B3B | #F07A7A | Overdue, delete, "now" line               |

Priority tags: High = bg #FDECEC / text #A12F2F, Medium = bg #FFF4E0 / text #8A5200, Low = bg #EEF1F5 / text #5B6577.
Calendar categories: events = accent-soft/accent-strong, personal and health = #E6F5EE/#17704A, task blocks = #FFF4E0/#8A5200.

## Type

- Headings: **Space Grotesk**. Everything else: **Inter**. Times and amounts use `font-variant-numeric: tabular-nums`.
- Display 34/600 · Page title 30/600 · Card title 17/600 · Body 14/400–500 · Label 13/500 · Meta 12/400 · Section label 12/600 uppercase.

## Spacing and shape

- Spacing scale: 4, 8, 12, 16, 20, 24, 28, 36, 44.
- Radius: 8 controls and nav items, 10 inputs, 12 cards, 99 pills and switches.
- Touch targets at least 44px tall. Visible focus ring in the accent.

## Layout

- Desktop: fixed 220px sidebar (logo, nav with counts, sync status at the bottom), content padding 36px 44px.
- Content uses cards in an auto-fit grid (min 280px). Detail panels sit to the right (min 300px).
- Phone width: sidebar stacks above content; grids collapse to one column.

## Components

Primary / secondary / ghost / danger buttons, text input, select, checkbox task row (title + meta line), priority and tag pills, sync status line (success / warning / muted), sidebar nav item (active = accent-soft fill), time row (52px time column), switch (48x28), segmented control (Day/Week/Month, Light/Dark/System).

## Logo in the app

The KEEL v3 mark (files in `brand/logo/`). Inside the Calm UI the app icon uses an ink tile (#14213D) with white strokes and an accent (#2F6FEB) dot; in dark mode, a light tile (#E6EAF2) with ink strokes.

## Screens designed

Today (light and dark), Todos (with task detail panel), Schedule (week view), Reminders and alarms, Settings (with default currency). See the canvas link above.
