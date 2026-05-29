# PanoptiCode

> **This is a concept project.** It was built as an exploration/prototype and may not work correctly, be actively maintained, or be suitable for production use.

PanoptiCode is a real-time observability dashboard for multi-agent coding systems. It consumes a vendor-neutral event protocol over SSE and renders live agent activity, task flow, and system health.

Currently runs against a built-in mock event source that simulates multiple agents working on tasks with heartbeats, state transitions, crashes, restarts, and inter-agent messaging.

## Screenshots

**Agent Activity** -- live status cards with context usage gauges and a streaming event feed.

![Agent Activity view](docs/screenshot-agents.png)

**Work Flow** -- Kanban-style task board grouped by status.

![Work Flow view](docs/screenshot-work.png)

## Stack

- React 19, TypeScript, Vite
- Zustand for state management (event-sourced pattern)
- No CSS framework -- inline styles with CSS custom properties, dark theme

## Getting started

```bash
npm install
npm run dev
```

The dev server starts with a mock event source. The dashboard shows:

- **Agent Activity** (`/`) -- live agent cards with status, context usage gauges, and an event feed
- **Work Flow** (`/work`) -- Kanban-style task board grouped by status

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check and production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Type-check only |

## Architecture

Data flows one direction: **Event source -> `useEventStream` hook -> Zustand stores -> React components**.

- `src/protocol/` -- Vendor-neutral event types and envelope format, designed to be extractable as a standalone package
- `src/stream/` -- SSE client and the `useEventStream` integration hook
- `src/store/` -- Zustand stores that project events into materialized view state
- `src/mock/` -- Mock event source simulating 5 agents and 10 tasks
- `src/components/` -- UI components (agents, tasks, layout, shared)
- `src/views/` -- Page-level route components

## License

None specified.
