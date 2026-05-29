import { useEffect, useRef } from 'react';
import { useEventsStore } from '../../store/events-store';
import { TimeAgo } from './TimeAgo';

const TYPE_COLORS: Record<string, string> = {
  agent: 'var(--cyan)',
  task: 'var(--purple)',
  message: 'var(--blue)',
  system: 'var(--yellow)',
  stream: 'var(--gray)',
};

function typeColor(eventType: string): string {
  const prefix = eventType.split('.')[0];
  return TYPE_COLORS[prefix] ?? 'var(--text-secondary)';
}

export function EventFeed({ maxHeight = 240 }: { maxHeight?: number }) {
  const events = useEventsStore((s) => s.events);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [events.length]);

  return (
    <div style={{
      background: 'var(--bg-secondary)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
    }}>
      <div style={{
        padding: '8px 12px',
        fontSize: '11px',
        fontWeight: 600,
        color: 'var(--text-secondary)',
        borderBottom: '1px solid var(--border)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      }}>
        Event Feed
      </div>
      <div
        ref={scrollRef}
        style={{
          maxHeight,
          overflow: 'auto',
          fontFamily: 'var(--font-mono)',
          fontSize: '11px',
          lineHeight: '1.8',
        }}
      >
        {events.slice(-100).map((e, i) => (
          <div
            key={`${e.seq}-${i}`}
            style={{
              padding: '2px 12px',
              display: 'flex',
              gap: '8px',
              alignItems: 'baseline',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <span style={{ color: 'var(--text-muted)', minWidth: '48px' }}>
              #{e.seq}
            </span>
            <span style={{
              color: typeColor(e.type),
              minWidth: '160px',
              fontWeight: 500,
            }}>
              {e.type}
            </span>
            <span style={{ color: 'var(--text-secondary)', minWidth: '80px' }}>
              {e.actor}
            </span>
            <span style={{ color: 'var(--text-muted)', flex: 1 }}>
              {e.message ?? e.subject ?? ''}
            </span>
            <TimeAgo ts={e.ts} />
          </div>
        ))}
      </div>
    </div>
  );
}
