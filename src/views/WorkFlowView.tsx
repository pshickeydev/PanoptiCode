import { TaskBoard } from '../components/tasks/TaskBoard';
import { TaskDetailPanel } from '../components/tasks/TaskDetailPanel';
import { EventFeed } from '../components/shared/EventFeed';

export function WorkFlowView() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      height: '100%',
    }}>
      <div style={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
        <TaskBoard />
      </div>
      <EventFeed maxHeight={160} />
      <TaskDetailPanel />
    </div>
  );
}
