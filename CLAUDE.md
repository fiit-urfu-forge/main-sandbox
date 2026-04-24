# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

This repo is a personal sandbox. The active project is `lab-tracker/`; the root-level `index.html` is an unrelated Codespaces demo page and should be ignored unless asked about it.

## lab-tracker

A single-page kanban board (React 19 + TypeScript + Vite + Tailwind v4) for tracking university lab assignments. UI copy is in Russian — preserve that when editing user-facing strings.

### Commands (run from `lab-tracker/`)

- `npm run dev` — Vite dev server on port 5173. `vite.config.ts` sets `hmr.clientPort: 443` / `protocol: 'wss'` because the server is accessed through a Codespaces HTTPS tunnel; don't "fix" those as if they were local defaults.
- `npm run build` — runs `tsc -b` then `vite build`. Build fails on TypeScript errors.
- `npm run lint` — ESLint across the project.
- `npm run preview` — serve the production build.

No test runner is configured.

### Architecture

State flows top-down from a single hook, and drag-and-drop is wired column-to-column (no within-column reordering).

- `src/hooks/useTasks.ts` is the single source of truth. It loads from `localStorage` under key `lab-tracker:tasks:v1`, seeds from `seeds.ts` on first run, and auto-persists on every change. If `localStorage` throws (private mode, quota), it flips `storageOk` to false and the app runs in memory-only mode — `App.tsx` shows a banner when this happens. The `firstRender` ref skips the initial write so seeding doesn't double-persist.
- `src/App.tsx` owns UI state (modal open/closed) and passes `tasks` + `addTask`/`deleteTask`/`moveTask` down to `Header`, `StatsBar`, `Board`, and `AddTaskModal`.
- `src/components/Board.tsx` wraps everything in a `DndContext`. Each `Column` registers as a droppable with `id = TaskStatus` ( `'todo' | 'in_progress' | 'done'`), and `TaskCard` is a draggable with `id = task.id`. On drop, `handleDragEnd` reads `over.id`, validates it against `STATUSES`, and calls `onMove` — that's the only way status changes.
- `src/hooks/useUrgency.ts` (`computeUrgency`) maps `deadline` + `status` to a color/label used for the card's left border. Thresholds: `< 3` days = red/urgent, `<= 7` = yellow/soon, otherwise green/ok; `done` is always slate/grey regardless of date. Keep this logic here — both `TaskCard` and `StatsBar` consume it.
- `src/types.ts` — `Task` shape plus `STATUSES` (iteration order = column order left-to-right) and `STATUS_META` (labels + Tailwind classes). Adding a status means updating both, plus the `grouped` record initializer in `Board.tsx`.

### Conventions worth knowing

- Tailwind v4 is used via `@tailwindcss/vite`; `src/index.css` imports it with `@import "tailwindcss"` (no `tailwind.config.js`). Custom keyframes (`card-enter`, `modal-enter`) live in that same CSS file.
- Task IDs use `crypto.randomUUID()` — assume a modern browser context.
- The storage key is versioned (`:v1`). If the `Task` shape changes incompatibly, bump to `:v2` and handle migration in `loadFromStorage` rather than silently breaking existing users.
