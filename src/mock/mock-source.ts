import type { AnyEvent, EventType } from '../protocol';
import type { AgentState } from '../protocol/payloads/agent';
import type { TaskStatus } from '../protocol/payloads/task';
import { AGENT_DEFS, TASK_DEFS } from './seed-data';

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

export function startMockSource(onEvent: (e: AnyEvent) => void): () => void {
  let seq = 0;
  const timers: ReturnType<typeof setTimeout>[] = [];
  let stopped = false;

  const agentStates = new Map<string, AgentState>();
  const taskStatuses = new Map<string, TaskStatus>();
  const agentTasks = new Map<string, string | null>();
  const contextPcts = new Map<string, number>();

  function emit(type: EventType, actor: string, payload: unknown, subject?: string) {
    if (stopped) return;
    const event = {
      seq: seq++,
      type,
      ts: new Date().toISOString(),
      actor,
      subject,
      payload,
      source: 'mock',
    };
    onEvent(event as AnyEvent);
  }

  function scheduleRecurring(fn: () => void, minMs: number, maxMs: number) {
    function tick() {
      if (stopped) return;
      fn();
      const timer = setTimeout(tick, randBetween(minMs, maxMs));
      timers.push(timer);
    }
    const timer = setTimeout(tick, randBetween(minMs, maxMs));
    timers.push(timer);
  }

  for (const agent of AGENT_DEFS) {
    emit('agent.started', 'system', {
      agent_id: agent.id,
      pool: agent.pool,
      model: agent.model,
      provider: agent.provider,
      context_window: 200000,
    });
    agentStates.set(agent.id, 'idle');
    agentTasks.set(agent.id, null);
    contextPcts.set(agent.id, Math.floor(randBetween(5, 25)));
  }

  for (const task of TASK_DEFS) {
    emit('task.created', 'architect', {
      task_id: task.id,
      title: task.title,
      type: task.type,
      status: 'pending' as TaskStatus,
      priority: task.priority,
      labels: task.labels,
      parent_id: task.parent_id,
      dependency_ids: task.dependency_ids,
    });
    taskStatuses.set(task.id, 'pending');
  }

  scheduleRecurring(() => {
    for (const agent of AGENT_DEFS) {
      const state = agentStates.get(agent.id)!;
      if (state === 'stopped' || state === 'crashed') continue;
      const pct = contextPcts.get(agent.id)!;
      const drift = randBetween(-3, 5);
      const newPct = Math.max(0, Math.min(100, pct + drift));
      contextPcts.set(agent.id, newPct);
      emit('agent.heartbeat', agent.id, {
        agent_id: agent.id,
        state,
        current_task_id: agentTasks.get(agent.id) ?? undefined,
        context_pct: Math.round(newPct),
      });
    }
  }, 1500, 3000);

  scheduleRecurring(() => {
    const liveAgents = AGENT_DEFS.filter(
      (a) => {
        const s = agentStates.get(a.id);
        return s && s !== 'stopped' && s !== 'crashed';
      }
    );
    if (liveAgents.length === 0) return;
    const agent = pick(liveAgents);
    const currentState = agentStates.get(agent.id)!;

    if (currentState === 'idle') {
      const pendingTasks = [...taskStatuses.entries()].filter(
        ([, status]) => status === 'pending' || status === 'queued'
      );
      if (pendingTasks.length > 0) {
        const [taskId] = pick(pendingTasks);
        agentStates.set(agent.id, 'active');
        agentTasks.set(agent.id, taskId);
        taskStatuses.set(taskId, 'in_progress');

        emit('agent.state_changed', agent.id, {
          agent_id: agent.id,
          prev_state: 'idle',
          new_state: 'active',
          task_id: taskId,
        });
        emit('task.status_changed', agent.id, {
          task_id: taskId,
          prev_status: 'pending',
          new_status: 'in_progress',
          assignee: agent.id,
        });
        emit('task.assigned', agent.id, {
          task_id: taskId,
          new_assignee: agent.id,
        });
      }
    } else if (currentState === 'active') {
      const taskId = agentTasks.get(agent.id);
      if (taskId && Math.random() > 0.3) {
        const newStatus: TaskStatus = Math.random() > 0.15 ? 'completed' : 'failed';
        taskStatuses.set(taskId, newStatus);
        agentStates.set(agent.id, 'idle');
        agentTasks.set(agent.id, null);

        emit('task.status_changed', agent.id, {
          task_id: taskId,
          prev_status: 'in_progress',
          new_status: newStatus,
        });
        emit('agent.state_changed', agent.id, {
          agent_id: agent.id,
          prev_state: 'active',
          new_state: 'idle',
        });
      }
    }
  }, 3000, 8000);

  scheduleRecurring(() => {
    const liveAgents = AGENT_DEFS.filter((a) => {
      const s = agentStates.get(a.id);
      return s && s !== 'stopped' && s !== 'crashed';
    });
    if (liveAgents.length <= 1) return;
    const from = pick(liveAgents);
    const others = liveAgents.filter((a) => a.id !== from.id);
    const to = pick(others);
    const msgId = `MSG-${String(seq).padStart(4, '0')}`;
    const messages = [
      'Can you review the changes in the auth module?',
      'I found a potential race condition in the connection pool.',
      'Tests are passing on my end, ready for merge.',
      'Need clarification on the API response format.',
      'Blocked on TASK-005, can you prioritize it?',
    ];
    emit('message.sent', from.id, {
      message_id: msgId,
      from: from.id,
      to: to.id,
      content: pick(messages),
    });
  }, 8000, 20000);

  scheduleRecurring(() => {
    const liveAgents = AGENT_DEFS.filter((a) => {
      const s = agentStates.get(a.id);
      return s && s !== 'stopped' && s !== 'crashed';
    });
    if (liveAgents.length === 0) return;
    const agent = pick(liveAgents);
    agentStates.set(agent.id, 'crashed');
    agentTasks.set(agent.id, null);
    emit('agent.crashed', 'system', {
      agent_id: agent.id,
      error: pick([
        'Context window exceeded',
        'API rate limit hit',
        'Unexpected tool error: ENOENT',
        'Session timeout after 300s inactivity',
      ]),
    });

    const restartTimer = setTimeout(() => {
      if (stopped) return;
      agentStates.set(agent.id, 'idle');
      contextPcts.set(agent.id, Math.floor(randBetween(5, 15)));
      emit('agent.started', 'system', {
        agent_id: agent.id,
        pool: agent.pool,
        model: agent.model,
        provider: agent.provider,
        context_window: 200000,
      });
    }, randBetween(5000, 15000));
    timers.push(restartTimer);
  }, 30000, 60000);

  return () => {
    stopped = true;
    for (const t of timers) clearTimeout(t);
  };
}
