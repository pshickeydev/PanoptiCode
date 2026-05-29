import { create } from 'zustand';

interface ConnectionState {
  connected: boolean;
  eventsPerSecond: number;
  setConnected: (connected: boolean) => void;
  setEventsPerSecond: (eps: number) => void;
}

export const useConnectionStore = create<ConnectionState>((set) => ({
  connected: false,
  eventsPerSecond: 0,
  setConnected: (connected) => set({ connected }),
  setEventsPerSecond: (eventsPerSecond) => set({ eventsPerSecond }),
}));
