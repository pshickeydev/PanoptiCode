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
        padding: '6px 12px',
        fontSize: '9px',
        fontWeight: 600,
        color: 'var(--text-muted)',
        borderBottom: '1px solid var(--border)',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        fontFamily: 'var(--font-mono)',
      }}>
        Event Feed
      </div>
      <div
        ref={scrollRef}
        style={{
          maxHeight,
          overflow: 'auto',
          fontFamily: 'var(--font-mono)',
          fontSize: '10px',
          lineHeight: '1.6',
        }}
      >
        {events.slice(-100).map((e, i) => (
          <div
            key={`${e.seq}-${i}`}
            style={{
              padding: '3px 12px',
              display: 'flex',
              gap: '8px',
              alignItems: 'baseline',
              background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)',
              borderLeft: `2px solid ${typeColor(e.type)}`,
              animation: 'fade-in 0.15s ease both',
            }}
          >
            <span style={{ color: 'var(--text-muted)', minWidth: '36px', fontSize: '9px' }}>
              {e.seq}
            </span>
            <span style={{
              color: typeColor(e.type),
              minWidth: '140px',
              fontWeight: 500,
            }}>
              {e.type}
            </span>
            <span style={{ color: 'var(--text-secondary)', minWidth: '80px' }}>
              {e.actor}
            </span>
            <span style={{ color: 'var(--text-muted)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {e.message ?? e.subject ?? ''}
            </span>
            <TimeAgo ts={e.ts} />
          </div>
        ))}
      </div>
    </div>
  );
}
