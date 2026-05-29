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
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px',
      fontSize: '12px',
      color: 'var(--text-secondary)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: connected ? 'var(--green)' : 'var(--red)',
            display: 'inline-block',
          }} />
          {connected ? 'Connected' : 'Disconnected'}
        </span>
        <span>{eps} events/s</span>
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
