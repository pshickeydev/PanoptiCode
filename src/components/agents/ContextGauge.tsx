export function ContextGauge({ pct }: { pct: number }) {
  const color = pct >= 95
    ? 'var(--gauge-crit)'
    : pct >= 80
      ? 'var(--gauge-warn)'
      : 'var(--gauge-ok)';

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '11px',
      color: 'var(--text-muted)',
    }}>
      <div style={{
        flex: 1,
        height: 4,
        background: 'var(--bg-primary)',
        borderRadius: 2,
        overflow: 'hidden',
      }}>
        <div style={{
          width: `${pct}%`,
          height: '100%',
          background: color,
          borderRadius: 2,
          transition: 'width 0.5s ease, background 0.3s ease',
        }} />
      </div>
      <span style={{ fontFamily: 'var(--font-mono)', minWidth: '32px', textAlign: 'right' }}>
        {pct}%
      </span>
    </div>
  );
}
