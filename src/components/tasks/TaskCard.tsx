import type { TaskSnapshot } from '../../store/tasks-store';
import { useTasksStore } from '../../store/tasks-store';
import { TimeAgo } from '../shared/TimeAgo';

const PRIORITY_COLORS: Record<string, string> = {
  critical: 'var(--priority-critical)',
  high: 'var(--priority-high)',
  medium: 'var(--priority-medium)',
  low: 'var(--priority-low)',
};

const TYPE_BADGES: Record<string, string> = {
  task: 'TSK',
  subtask: 'SUB',
  workflow: 'WFL',
  message: 'MSG',
  step: 'STP',
};

export function TaskCard({ task }: { task: TaskSnapshot }) {
  const selectTask = useTasksStore((s) => s.selectTask);

  return (
    <div
      onClick={() => selectTask(task.task_id)}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderLeft: `3px solid ${PRIORITY_COLORS[task.priority] ?? 'var(--gray)'}`,
        borderRadius: 'var(--radius-sm)',
        padding: '10px 10px 10px 12px',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease',
        animation: 'fade-in 0.2s ease both',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-1px)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
        e.currentTarget.style.background = 'var(--bg-card-hover)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.background = 'var(--bg-card)';
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '6px',
      }}>
        <span style={{
          fontSize: '9px',
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-muted)',
          fontWeight: 500,
        }}>
          {task.task_id}
        </span>
        <span style={{
          fontSize: '8px',
          padding: '1px 5px',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--bg-surface)',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-mono)',
          fontWeight: 600,
          letterSpacing: '0.04em',
        }}>
          {TYPE_BADGES[task.type] ?? task.type}
        </span>
      </div>

      <div style={{
        fontSize: '12px',
        fontWeight: 500,
        color: 'var(--text-primary)',
        lineHeight: 1.35,
      }}>
        {task.title}
      </div>

      {task.labels.length > 0 && (
        <div style={{ display: 'flex', gap: '3px', flexWrap: 'wrap' }}>
          {task.labels.map((label) => (
            <span key={label} style={{
              fontSize: '9px',
              padding: '1px 6px',
              borderRadius: '9999px',
              background: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-mono)',
            }}>
              {label}
            </span>
          ))}
        </div>
      )}

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '10px',
        color: 'var(--text-muted)',
      }}>
        {task.assignee ? (
          <span style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            color: 'var(--text-secondary)',
          }}>
            <span style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: 'var(--accent-dim)',
              border: '1px solid var(--accent)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '7px',
              color: 'var(--accent)',
              fontWeight: 700,
              fontFamily: 'var(--font-mono)',
            }}>
              {task.assignee[0].toUpperCase()}
            </span>
            {task.assignee}
          </span>
        ) : (
          <span style={{ fontStyle: 'italic' }}>unassigned</span>
        )}
        <TimeAgo ts={task.updated_at} />
      </div>

      {task.dependency_ids.length > 0 && (
        <div style={{
          fontSize: '9px',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-mono)',
        }}>
          {task.dependency_ids.length} dep{task.dependency_ids.length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
}
