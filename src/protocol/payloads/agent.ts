export type AgentState =
  | 'starting'
  | 'idle'
  | 'active'
  | 'suspended'
  | 'stopping'
  | 'stopped'
  | 'crashed';

export interface AgentStartedPayload {
  agent_id: string;
  pool?: string;
  model?: string;
  provider?: string;
  context_window?: number;
}

export interface AgentStoppedPayload {
  agent_id: string;
  reason?: string;
  exit_code?: number;
}

export interface AgentCrashedPayload {
  agent_id: string;
  error: string;
  stack?: string;
}

export interface AgentStateChangedPayload {
  agent_id: string;
  prev_state: AgentState;
  new_state: AgentState;
  task_id?: string;
}

export interface AgentHeartbeatPayload {
  agent_id: string;
  state: AgentState;
  current_task_id?: string;
  context_pct?: number;
  uptime_seconds?: number;
  model?: string;
}
