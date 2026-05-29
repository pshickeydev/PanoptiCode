import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'var(--sidebar-width) 1fr',
      gridTemplateRows: 'var(--header-height) 1fr',
      minHeight: '100vh',
    }}>
      <Sidebar />
      <Header />
      <main style={{
        gridColumn: 2,
        gridRow: 2,
        overflow: 'auto',
        padding: '16px',
      }}>
        {children}
      </main>
    </div>
  );
}
