import type { CSSProperties } from 'react';
import type { AgentSnapshot } from '../../store/agents-store';
import type { AgentState } from '../../protocol';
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

function cardStyle(state: AgentState): CSSProperties {
  const base: CSSProperties = {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    padding: '14px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    transition: 'all 0.2s ease',
    cursor: 'default',
    animation: 'fade-in 0.3s ease both',
  };

  switch (state) {
    case 'active':
      return {
        ...base,
        borderColor: 'transparent',
        animation: 'fade-in 0.3s ease both, glow-pulse 3s ease-in-out infinite',
      };
    case 'crashed':
      return {
        ...base,
        background: 'rgba(239, 68, 68, 0.06)',
        borderColor: 'transparent',
        animation: 'fade-in 0.3s ease both, crash-glow 2s ease-in-out infinite',
      };
    case 'stopped':
      return {
        ...base,
        opacity: 0.45,
      };
    default:
      return base;
  }
}

export function AgentCard({ agent }: { agent: AgentSnapshot }) {
  return (
    <div style={cardStyle(agent.state)}>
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
          <span style={{
            fontWeight: 600,
            fontSize: '13px',
            letterSpacing: '-0.01em',
          }}>
            {agent.agent_id}
          </span>
        </div>
        <span style={{
          fontSize: '9px',
          padding: '2px 6px',
          borderRadius: 'var(--radius-sm)',
          background: agent.state === 'active' ? 'var(--accent-dim)' : 'var(--bg-surface)',
          color: agent.state === 'active' ? 'var(--accent)' : 'var(--text-muted)',
          fontFamily: 'var(--font-mono)',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}>
          {STATE_LABELS[agent.state] ?? agent.state}
        </span>
      </div>

      {agent.model && (
        <div style={{
          fontSize: '10px',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-mono)',
        }}>
          {agent.model}
          {agent.pool && <span style={{ color: 'var(--border)' }}> / </span>}
          {agent.pool && <span>{agent.pool}</span>}
        </div>
      )}

      {agent.current_task_id && (
        <div style={{
          fontSize: '11px',
          color: 'var(--accent)',
          fontFamily: 'var(--font-mono)',
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
          fontWeight: 500,
        }}>
          <span style={{ fontSize: '8px' }}>&#9654;</span>
          {agent.current_task_id}
        </div>
      )}

      {agent.error && (
        <div style={{
          fontSize: '10px',
          color: 'var(--red)',
          fontFamily: 'var(--font-mono)',
          wordBreak: 'break-word',
          padding: '6px 8px',
          background: 'rgba(239, 68, 68, 0.08)',
          borderRadius: 'var(--radius-sm)',
          lineHeight: 1.4,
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
