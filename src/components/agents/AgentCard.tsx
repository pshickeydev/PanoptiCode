import type { AgentSnapshot } from '../../store/agents-store';
import { StatusDot } from '../shared/StatusDot';
import { TimeAgo } from '../shared/TimeAgo';
import { ContextGauge } from './ContextGauge';

const STATE_LABELS: Record<string, string> = {
  starting: 'Starting',
  idle: 'Idle',
  active: 'Active',
  suspended: 'Suspended',
  stopping: 'Stopping',
  stopped: 'Stopped',
  crashed: 'Crashed',
};

export function AgentCard({ agent }: { agent: AgentSnapshot }) {
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      padding: '14px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      transition: 'border-color 0.15s',
      cursor: 'default',
    }}
    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; }}
    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <StatusDot status={agent.state} pulse={agent.state === 'active'} />
          <span style={{ fontWeight: 600, fontSize: '13px' }}>
            {agent.agent_id}
          </span>
        </div>
        <span style={{
          fontSize: '10px',
          padding: '2px 6px',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--bg-surface)',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-mono)',
        }}>
          {STATE_LABELS[agent.state] ?? agent.state}
        </span>
      </div>

      {agent.model && (
        <div style={{
          fontSize: '11px',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-mono)',
        }}>
          {agent.model}
          {agent.pool && <span> / {agent.pool}</span>}
        </div>
      )}

      {agent.current_task_id && (
        <div style={{
          fontSize: '12px',
          color: 'var(--text-secondary)',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}>
          <span style={{ color: 'var(--accent)' }}>&#9654;</span>
          {agent.current_task_id}
        </div>
      )}

      {agent.error && (
        <div style={{
          fontSize: '11px',
          color: 'var(--red)',
          fontFamily: 'var(--font-mono)',
          wordBreak: 'break-word',
        }}>
          {agent.error}
        </div>
      )}

      <ContextGauge pct={agent.context_pct} />

      <div style={{
        display: 'flex',
        justifyContent: 'flex-end',
      }}>
        <TimeAgo ts={agent.last_heartbeat} />
      </div>
    </div>
  );
}
