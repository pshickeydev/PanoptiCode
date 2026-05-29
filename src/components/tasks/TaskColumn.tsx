import type { TaskSnapshot } from '../../store/tasks-store';
import type { TaskStatus } from '../../protocol';
import { TaskCard } from './TaskCard';

const STATUS_LABELS: Record<TaskStatus, string> = {
  pending: 'Pending',
  queued: 'Queued',
  in_progress: 'In Progress',
  blocked: 'Blocked',
  completed: 'Completed',
  failed: 'Failed',
  cancelled: 'Cancelled',
};

const STATUS_COLORS: Record<TaskStatus, string> = {
  pending: 'var(--gray)',
  queued: 'var(--blue)',
  in_progress: 'var(--green)',
  blocked: 'var(--red)',
  completed: 'var(--cyan)',
  failed: 'var(--red)',
  cancelled: 'var(--gray)',
};

export function TaskColumn({ status, tasks }: { status: TaskStatus; tasks: TaskSnapshot[] }) {
  return (
    <div style={{
      minWidth: 240,
      maxWidth: 300,
      flex: '1 0 240px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 4px',
        borderBottom: `2px solid ${STATUS_COLORS[status]}`,
      }}>
        <span style={{
          fontSize: '12px',
          fontWeight: 600,
          color: 'var(--text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
        }}>
          {STATUS_LABELS[status]}
        </span>
        <span style={{
          fontSize: '11px',
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-muted)',
          background: 'var(--bg-surface)',
          padding: '0 6px',
          borderRadius: '9999px',
        }}>
          {tasks.length}
        </span>
      </div>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        flex: 1,
      }}>
        {tasks.map((task) => (
          <TaskCard key={task.task_id} task={task} />
        ))}
      </div>
    </div>
  );
}
