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

const STATUS_GLOWS: Record<string, string> = {
  active: '0 0 6px rgba(16, 185, 129, 0.5)',
  crashed: '0 0 6px rgba(239, 68, 68, 0.4)',
};

export function StatusDot({ status, pulse }: { status: string; pulse?: boolean }) {
  const color = STATUS_COLORS[status] ?? 'var(--gray)';
  const glow = STATUS_GLOWS[status];
  const style: CSSProperties = {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: color,
    display: 'inline-block',
    flexShrink: 0,
    color,
    boxShadow: glow,
    animation: pulse ? 'pulse-dot 2s ease-in-out infinite' : undefined,
  };

  return <span style={style} title={status} />;
}
