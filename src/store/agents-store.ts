import { create } from 'zustand';
import type { AgentState, AnyEvent } from '../protocol';

export interface AgentSnapshot {
  agent_id: string;
  state: AgentState;
  current_task_id: string | null;
  context_pct: number;
  model: string | null;
  provider: string | null;
  pool: string | null;
  last_heartbeat: string;
  started_at: string | null;
  error: string | null;
}

interface AgentsState {
  agents: Record<string, AgentSnapshot>;
  agentList: AgentSnapshot[];
  activeCount: number;
  crashedCount: number;
  dispatch: (event: AnyEvent) => void;
}

function deriveList(agents: Record<string, AgentSnapshot>) {
  const list = Object.values(agents).sort((a, b) =>
    a.agent_id.localeCompare(b.agent_id)
  );
  return {
    agentList: list,
    activeCount: list.filter((a) => a.state === 'active').length,
    crashedCount: list.filter((a) => a.state === 'crashed').length,
  };
}

export const useAgentsStore = create<AgentsState>((set) => ({
  agents: {},
  agentList: [],
  activeCount: 0,
  crashedCount: 0,

  dispatch: (event) => {
    set((state) => {
      const agents = { ...state.agents };

      switch (event.type) {
        case 'agent.started': {
          const p = event.payload;
          agents[p.agent_id] = {
            agent_id: p.agent_id,
            state: 'idle',
            current_task_id: null,
            context_pct: 0,
            model: p.model ?? null,
            provider: p.provider ?? null,
            pool: p.pool ?? null,
            last_heartbeat: event.ts,
            started_at: event.ts,
            error: null,
          };
          break;
        }
        case 'agent.state_changed': {
          const p = event.payload;
          const existing = agents[p.agent_id];
          if (existing) {
            agents[p.agent_id] = {
              ...existing,
              state: p.new_state,
              current_task_id: p.task_id ?? existing.current_task_id,
              last_heartbeat: event.ts,
              error: null,
            };
          }
          break;
        }
        case 'agent.heartbeat': {
          const p = event.payload;
          const existing = agents[p.agent_id];
          if (existing) {
            agents[p.agent_id] = {
              ...existing,
              state: p.state,
              context_pct: p.context_pct ?? existing.context_pct,
              current_task_id: p.current_task_id ?? existing.current_task_id,
              last_heartbeat: event.ts,
            };
          }
          break;
        }
        case 'agent.crashed': {
          const p = event.payload;
          const existing = agents[p.agent_id];
          if (existing) {
            agents[p.agent_id] = {
              ...existing,
              state: 'crashed',
              error: p.error,
              current_task_id: null,
              last_heartbeat: event.ts,
            };
          }
          break;
        }
        case 'agent.stopped': {
          const p = event.payload;
          const existing = agents[p.agent_id];
          if (existing) {
            agents[p.agent_id] = {
              ...existing,
              state: 'stopped',
              current_task_id: null,
              last_heartbeat: event.ts,
            };
          }
          break;
        }
        default:
          return state;
      }

      return { agents, ...deriveList(agents) };
    });
  },
}));
