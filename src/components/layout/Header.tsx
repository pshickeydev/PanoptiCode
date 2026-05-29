import { useConnectionStore } from '../../store/connection-store';
import { useAgentsStore } from '../../store/agents-store';

export function Header() {
  const connected = useConnectionStore((s) => s.connected);
  const eps = useConnectionStore((s) => s.eventsPerSecond);
  const totalAgents = useAgentsStore((s) => s.agentList.length);
  const activeCount = useAgentsStore((s) => s.activeCount);
  const crashedCount = useAgentsStore((s) => s.crashedCount);

  return (
    <header style={{
      gridColumn: 2,
      gridRow: 1,
      background: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border)',
      boxShadow: '0 1px 0 0 var(--accent-dim)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 20px',
      fontSize: '11px',
      fontFamily: 'var(--font-mono)',
      fontWeight: 500,
      color: 'var(--text-secondary)',
      fontVariantNumeric: 'tabular-nums',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: connected ? 'var(--green)' : 'var(--red)',
            display: 'inline-block',
            boxShadow: connected
              ? '0 0 6px rgba(16, 185, 129, 0.5)'
              : '0 0 6px rgba(239, 68, 68, 0.5)',
            animation: connected ? 'pulse-dot 3s ease-in-out infinite' : undefined,
            color: connected ? 'var(--green)' : 'var(--red)',
          }} />
          {connected ? 'CONNECTED' : 'DISCONNECTED'}
        </span>
        <span style={{ color: 'var(--text-muted)' }}>
          {eps} evt/s
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <span>{totalAgents} agents</span>
        <span style={{ color: 'var(--green)' }}>{activeCount} active</span>
        {crashedCount > 0 && (
          <span style={{ color: 'var(--red)' }}>{crashedCount} crashed</span>
        )}
      </div>
    </header>
  );
}
