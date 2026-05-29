# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Project Is

PanoptiCode is a real-time observability dashboard for multi-agent coding systems (like [Gas City](https://github.com/gastownhall/gascity)). It consumes a vendor-neutral event protocol over SSE and renders live agent activity and work/task flow. Currently runs against a built-in mock event source for development.

## Commands

- `npm run dev` — start Vite dev server with hot reload
- `npm run build` — type-check with `tsc -b` then production build
- `npx tsc --noEmit` — type-check only (no output)
- `npm run lint` — ESLint

## Architecture

**Data flow is one-directional:** Event source → `useEventStream` hook → Zustand stores → React components.

### Protocol layer (`src/protocol/`)

Vendor-neutral, zero runtime dependencies, pure TypeScript types. Designed to be extractable as a standalone npm package.

- `EventEnvelope<T, P>` is the base wire format: `{ seq, type, ts, actor, subject?, payload }`.
- `EventTypeMap` maps each dot-namespaced event type string (e.g. `"agent.heartbeat"`, `"task.status_changed"`) to its typed payload interface.
- `AnyEvent` is the discriminated union — switching on `event.type` narrows `event.payload` automatically.
- Event type prefixes: `agent.*`, `task.*`, `message.*`, `system.*`, `stream.*`.

### Store layer (`src/store/`)

Zustand stores use an **event-sourced pattern**: each store has a `dispatch(event: AnyEvent)` method that switches on event types and projects events into materialized snapshots.

**Critical constraint for React 19 compatibility:** Store selectors must never create new array/object references on each call (causes infinite `useSyncExternalStore` loops). Derived data (`agentList`, `tasksByStatus`, counts) is computed inside the `dispatch` updater and stored as top-level state fields, not computed in selectors.

- `agents-store` — `Record<string, AgentSnapshot>` plus pre-computed `agentList`, `activeCount`, `crashedCount`
- `tasks-store` — `Record<string, TaskSnapshot>` plus pre-computed `tasksByStatus` (grouped by status)
- `events-store` — ring buffer of last 500 raw events
- `connection-store` — SSE connection status and events/sec throughput

### Stream layer (`src/stream/`)

- `SSEClient` — wraps native `EventSource` with seq tracking for resume
- `useEventStream` hook — the single integration point. Routes incoming events to domain stores by type prefix. Pass `'mock'` or `{ url: string }` to select source.

### Mock source (`src/mock/`)

`startMockSource(onEvent)` simulates 5 agents working on 10 tasks with recurring heartbeats, state transitions, crashes/restarts, and inter-agent messages. Used for development — wired in `App.tsx` via `useEventStream('mock')`.

### Styling

Inline styles with CSS custom properties defined in `src/styles/index.css`. Dark theme. No CSS framework. Color tokens: `--green`, `--red`, `--yellow`, `--blue`, `--accent`, gauge thresholds at `--gauge-ok`/`--gauge-warn`/`--gauge-crit`.

## Adding a New Event Type

1. Add the payload interface in `src/protocol/payloads/` (new file or existing)
2. Re-export it from `src/protocol/payloads/index.ts` and `src/protocol/index.ts`
3. Add the `'namespace.event_name': PayloadType` entry to `EventTypeMap` in `src/protocol/events.ts`
4. Handle the new type in the relevant store's `dispatch` switch
5. If using mock mode, emit it from `src/mock/mock-source.ts`

## TypeScript Configuration

`erasableSyntaxOnly` is enabled — do not use `private`/`protected`/`public` parameter properties in constructors. Use plain field declarations instead.
