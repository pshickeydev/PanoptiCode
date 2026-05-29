import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Agents', icon: '◉' },
  { to: '/work', label: 'Work', icon: '▦' },
];

export function Sidebar() {
  return (
    <nav style={{
      gridColumn: 1,
      gridRow: '1 / -1',
      background: 'var(--bg-secondary)',
      borderRight: '1px solid var(--border)',
      padding: '16px 0',
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
    }}>
      <div style={{
        padding: '0 16px 16px',
        fontSize: '14px',
        fontWeight: 700,
        letterSpacing: '0.05em',
        color: 'var(--accent)',
        fontFamily: 'var(--font-mono)',
      }}>
        PanoptiCode
      </div>
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 16px',
            fontSize: '13px',
            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
            background: isActive ? 'var(--bg-card)' : 'transparent',
            borderLeft: isActive ? '2px solid var(--accent)' : '2px solid transparent',
            textDecoration: 'none',
            transition: 'all 0.15s',
          })}
        >
          <span style={{ fontSize: '16px' }}>{item.icon}</span>
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
