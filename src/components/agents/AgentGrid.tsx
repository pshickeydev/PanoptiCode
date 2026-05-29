import { useAgentsStore } from '../../store/agents-store';
import { AgentCard } from './AgentCard';

export function AgentGrid() {
  const agents = useAgentsStore((s) => s.agentList);

  if (agents.length === 0) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px',
        color: 'var(--text-muted)',
        fontSize: '14px',
      }}>
        Waiting for agent events...
      </div>
    );
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '12px',
    }}>
      {agents.map((agent) => (
        <AgentCard key={agent.agent_id} agent={agent} />
      ))}
    </div>
  );
}
