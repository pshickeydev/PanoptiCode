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
    <>
      <div
        onClick={() => selectTask(null)}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.4)',
          zIndex: 99,
          animation: 'fade-backdrop 0.15s ease both',
          cursor: 'pointer',
        }}
      />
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
        boxShadow: '-12px 0 40px rgba(0,0,0,0.4)',
        animation: 'slide-in-right 0.2s cubic-bezier(0.16, 1, 0.3, 1) both',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 16px',
          borderBottom: '1px solid var(--border)',
        }}>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: 'var(--text-muted)',
            fontWeight: 500,
          }}>
            {task.task_id}
          </span>
          <button
            onClick={() => selectTask(null)}
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border)',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              fontSize: '14px',
              lineHeight: 1,
              padding: '4px 8px',
              borderRadius: 'var(--radius-sm)',
              transition: 'color 0.15s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; }}
          >
            &#x2715;
          </button>
        </div>

        <div style={{
          flex: 1,
          overflow: 'auto',
          padding: '20px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}>
          <h2 style={{ fontSize: '15px', fontWeight: 600, lineHeight: 1.4 }}>{task.title}</h2>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <StatusDot status={task.status} />
            <span style={{
              fontSize: '11px',
              textTransform: 'uppercase',
              fontWeight: 600,
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.04em',
            }}>
              {task.status.replace('_', ' ')}
            </span>
            <span style={{
              fontSize: '10px',
              padding: '2px 8px',
              borderRadius: 'var(--radius-sm)',
              borderLeft: `3px solid ${PRIORITY_COLORS[task.priority] ?? 'var(--gray)'}`,
              background: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-mono)',
            }}>
              {task.priority}
            </span>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '12px',
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
          }}>
            <DetailRow label="Type" value={task.type} />
            <DetailRow label="Assignee" value={task.assignee ?? 'unassigned'} />
            <DetailRow label="Created">
              <TimeAgo ts={task.created_at} />
            </DetailRow>
            <DetailRow label="Updated">
              <TimeAgo ts={task.updated_at} />
            </DetailRow>
          </div>

          {task.description && (
            <div>
              <SectionLabel>Description</SectionLabel>
              <p style={{
                fontSize: '12px',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
              }}>
                {task.description}
              </p>
            </div>
          )}

          {task.labels.length > 0 && (
            <div>
              <SectionLabel>Labels</SectionLabel>
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                {task.labels.map((label) => (
                  <span key={label} style={{
                    fontSize: '10px',
                    padding: '2px 8px',
                    borderRadius: '9999px',
                    background: 'var(--bg-surface)',
                    color: 'var(--text-secondary)',
                    fontFamily: 'var(--font-mono)',
                  }}>
                    {label}
                  </span>
                ))}
              </div>
            </div>
          )}

          {task.dependency_ids.length > 0 && (
            <div>
              <SectionLabel>Dependencies</SectionLabel>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {task.dependency_ids.map((dep) => (
                  <span key={dep} style={{
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--accent)',
                    cursor: 'pointer',
                    fontWeight: 500,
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
              <SectionLabel>Parent</SectionLabel>
              <span
                style={{
                  fontSize: '11px',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--accent)',
                  cursor: 'pointer',
                  fontWeight: 500,
                }}
                onClick={() => selectTask(task.parent_id)}
              >
                {task.parent_id}
              </span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontSize: '9px',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      color: 'var(--text-muted)',
      marginBottom: '6px',
      fontFamily: 'var(--font-mono)',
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
      fontSize: '11px',
    }}>
      <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>{label}</span>
      <span style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
        {children ?? value}
      </span>
    </div>
  );
}
