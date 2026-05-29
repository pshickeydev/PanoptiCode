import type { CSSProperties } from 'react';

const STATUS_COLORS: Record<string, string> = {
  active: 'var(--green)',
  idle: 'var(--yellow)',
  starting: 'var(--blue)',
  suspended: 'var(--orange)',
  stopping: 'var(--orange)',
  stopped: 'var(--gray)',
  crashed: 'var(--red)',
};

export function StatusDot({ status, pulse }: { status: string; pulse?: boolean }) {
  const color = STATUS_COLORS[status] ?? 'var(--gray)';
  const style: CSSProperties = {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: color,
    display: 'inline-block',
    flexShrink: 0,
    color,
    animation: pulse ? 'pulse-dot 2s ease-in-out infinite' : undefined,
  };

  return <span style={style} title={status} />;
}
