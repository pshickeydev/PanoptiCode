import { AgentGrid } from '../components/agents/AgentGrid';
import { EventFeed } from '../components/shared/EventFeed';

export function AgentActivityView() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      height: '100%',
    }}>
      <div style={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
        <AgentGrid />
      </div>
      <EventFeed maxHeight={200} />
    </div>
  );
}
