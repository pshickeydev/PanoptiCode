import { useState, useEffect } from 'react';

function formatTimeAgo(ts: string): string {
  const diff = Date.now() - new Date(ts).getTime();
  const seconds = Math.floor(diff / 1000);
  if (seconds < 5) return 'just now';
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
}

export function TimeAgo({ ts }: { ts: string }) {
  const [text, setText] = useState(() => formatTimeAgo(ts));

  useEffect(() => {
    setText(formatTimeAgo(ts));
    const interval = setInterval(() => setText(formatTimeAgo(ts)), 1000);
    return () => clearInterval(interval);
  }, [ts]);

  return (
    <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>
      {text}
    </span>
  );
}
