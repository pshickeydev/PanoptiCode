import type { CSSProperties } from 'react';

export function ContextGauge({ pct }: { pct: number }) {
  const color = pct >= 95
    ? 'var(--gauge-crit)'
    : pct >= 80
      ? 'var(--gauge-warn)'
      : 'var(--gauge-ok)';

  const fillStyle: CSSProperties = {
    width: `${pct}%`,
    height: '100%',
    background: pct >= 80
      ? `linear-gradient(90deg, ${color}, ${color})`
      : color,
    borderRadius: 3,
    transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1), background 0.3s ease',
  };

  if (pct >= 80) {
    fillStyle.backgroundImage = `linear-gradient(
      90deg,
      ${color} 0%,
      ${color} 40%,
      rgba(255,255,255,0.15) 50%,
      ${color} 60%,
      ${color} 100%
    )`;
    fillStyle.backgroundSize = '200% 100%';
    fillStyle.animation = 'shimmer 2s linear infinite';
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '10px',
      color: 'var(--text-muted)',
      fontFamily: 'var(--font-mono)',
    }}>
      <span style={{ fontSize: '9px', color: 'var(--text-muted)', letterSpacing: '0.03em' }}>
        CTX
      </span>
      <div style={{
        flex: 1,
        height: 6,
        background: 'var(--bg-primary)',
        borderRadius: 3,
        overflow: 'hidden',
      }}>
        <div style={fillStyle} />
      </div>
      <span style={{
        minWidth: '28px',
        textAlign: 'right',
        fontVariantNumeric: 'tabular-nums',
        color: pct >= 80 ? color : 'var(--text-muted)',
        fontWeight: pct >= 80 ? 600 : 400,
      }}>
        {pct}%
      </span>
    </div>
  );
}
