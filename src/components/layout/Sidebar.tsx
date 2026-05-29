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
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      paddingTop: '12px',
      gap: '2px',
    }}>
      <div style={{
        width: 32,
        height: 32,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '18px',
        fontWeight: 700,
        color: 'var(--accent)',
        fontFamily: 'var(--font-mono)',
        marginBottom: '16px',
        border: '1.5px solid var(--accent-dim)',
        borderRadius: 'var(--radius-md)',
        letterSpacing: '-0.02em',
      }}>
        P
      </div>
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          title={item.label}
          style={({ isActive }) => ({
            width: 36,
            height: 36,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px',
            color: isActive ? 'var(--accent)' : 'var(--text-muted)',
            background: isActive ? 'var(--accent-dim)' : 'transparent',
            borderRadius: 'var(--radius-md)',
            textDecoration: 'none',
            transition: 'all 0.15s',
          })}
        >
          {item.icon}
        </NavLink>
      ))}
    </nav>
  );
}
