import { create } from 'zustand';
import type { AnyEvent } from '../protocol';

const MAX_EVENTS = 500;

interface EventsState {
  events: AnyEvent[];
  push: (event: AnyEvent) => void;
}

export const useEventsStore = create<EventsState>((set) => ({
  events: [],
  push: (event) =>
    set((state) => ({
      events:
        state.events.length >= MAX_EVENTS
          ? [...state.events.slice(-(MAX_EVENTS - 1)), event]
          : [...state.events, event],
    })),
}));
