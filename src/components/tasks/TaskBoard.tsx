import { useTasksStore, VISIBLE_STATUSES } from '../../store/tasks-store';
import { TaskColumn } from './TaskColumn';

export function TaskBoard() {
  const tasksByStatus = useTasksStore((s) => s.tasksByStatus);

  return (
    <div style={{
      display: 'flex',
      gap: '12px',
      overflow: 'auto',
      padding: '4px 0',
      minHeight: 0,
      flex: 1,
    }}>
      {VISIBLE_STATUSES.map((status) => (
        <TaskColumn
          key={status}
          status={status}
          tasks={tasksByStatus[status]}
        />
      ))}
    </div>
  );
}
