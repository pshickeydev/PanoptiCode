import { useTasksStore } from '../../store/tasks-store';
import { StatusDot } from '../shared/StatusDot';
import { TimeAgo } from '../shared/TimeAgo';

const PRIORITY_COLORS: Record<string, string> = {
  critical: 'var(--priority-critical)',
  high: 'var(--priority-high)',
  medium: 'var(--priority-medium)',
  low: 'var(--priority-low)',
};

export function TaskDetailPanel() {
  const task = useTasksStore((s) =>
    s.selectedTaskId ? s.tasks[s.selectedTaskId] ?? null : null
  );
  const selectTask = useTasksStore((s) => s.selectTask);

  if (!task) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      bottom: 0,
      width: 380,
      background: 'var(--bg-secondary)',
      borderLeft: '1px solid var(--border)',
      zIndex: 100,
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '-8px 0 24px rgba(0,0,0,0.3)',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px',
        borderBottom: '1px solid var(--border)',
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '12px',
          color: 'var(--text-muted)',
        }}>
          {task.task_id}
        </span>
        <button
          onClick={() => selectTask(null)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            fontSize: '18px',
            lineHeight: 1,
            padding: '4px',
          }}
        >
          &#x2715;
        </button>
      </div>

      <div style={{
        flex: 1,
        overflow: 'auto',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}>
        <h2 style={{ fontSize: '16px', fontWeight: 600 }}>{task.title}</h2>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <StatusDot status={task.status} />
          <span style={{
            fontSize: '12px',
            textTransform: 'uppercase',
            fontWeight: 600,
            color: 'var(--text-secondary)',
          }}>
            {task.status.replace('_', ' ')}
          </span>
          <span style={{
            fontSize: '11px',
            padding: '2px 8px',
            borderRadius: 'var(--radius-sm)',
            borderLeft: `3px solid ${PRIORITY_COLORS[task.priority] ?? 'var(--gray)'}`,
            background: 'var(--bg-surface)',
            color: 'var(--text-secondary)',
          }}>
            {task.priority}
          </span>
        </div>

        <DetailRow label="Type" value={task.type} />
        <DetailRow label="Assignee" value={task.assignee ?? 'Unassigned'} />
        <DetailRow label="Created">
          <TimeAgo ts={task.created_at} />
        </DetailRow>
        <DetailRow label="Updated">
          <TimeAgo ts={task.updated_at} />
        </DetailRow>

        {task.description && (
          <div>
            <Label>Description</Label>
            <p style={{
              fontSize: '13px',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
            }}>
              {task.description}
            </p>
          </div>
        )}

        {task.labels.length > 0 && (
          <div>
            <Label>Labels</Label>
            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
              {task.labels.map((label) => (
                <span key={label} style={{
                  fontSize: '11px',
                  padding: '2px 8px',
                  borderRadius: '9999px',
                  background: 'var(--bg-surface)',
                  color: 'var(--text-secondary)',
                }}>
                  {label}
                </span>
              ))}
            </div>
          </div>
        )}

        {task.dependency_ids.length > 0 && (
          <div>
            <Label>Dependencies</Label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {task.dependency_ids.map((dep) => (
                <span key={dep} style={{
                  fontSize: '12px',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--accent)',
                  cursor: 'pointer',
                }}
                onClick={() => selectTask(dep)}
                >
                  {dep}
                </span>
              ))}
            </div>
          </div>
        )}

        {task.parent_id && (
          <div>
            <Label>Parent</Label>
            <span
              style={{
                fontSize: '12px',
                fontFamily: 'var(--font-mono)',
                color: 'var(--accent)',
                cursor: 'pointer',
              }}
              onClick={() => selectTask(task.parent_id)}
            >
              {task.parent_id}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontSize: '10px',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      color: 'var(--text-muted)',
      marginBottom: '4px',
    }}>
      {children}
    </div>
  );
}

function DetailRow({ label, value, children }: {
  label: string;
  value?: string;
  children?: React.ReactNode;
}) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '12px',
    }}>
      <span style={{ color: 'var(--text-muted)' }}>{label}</span>
      <span style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
        {children ?? value}
      </span>
    </div>
  );
}
