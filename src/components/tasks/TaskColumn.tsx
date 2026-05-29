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
        padding: '6px 0',
        borderBottom: `2px solid ${STATUS_COLORS[status]}`,
      }}>
        <span style={{
          fontSize: '10px',
          fontWeight: 600,
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          fontFamily: 'var(--font-mono)',
        }}>
          {STATUS_LABELS[status]}
        </span>
        <span style={{
          fontSize: '10px',
          fontFamily: 'var(--font-mono)',
          fontWeight: 600,
          color: tasks.length > 0 ? 'var(--text-secondary)' : 'var(--text-muted)',
          background: 'var(--bg-surface)',
          padding: '0 6px',
          borderRadius: '9999px',
          fontVariantNumeric: 'tabular-nums',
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
