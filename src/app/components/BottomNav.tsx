import { NavLink, useLocation } from 'react-router';
import { Home, BookOpen, Flame, PenLine } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const tabs = [
  { to: '/', label: 'Home', icon: Home, exact: true },
  { to: '/surah', label: 'Surah', icon: BookOpen, exact: false },
  { to: '/streak', label: 'Streak', icon: Flame, exact: false },
  { to: '/reflect', label: 'Reflect', icon: PenLine, exact: false },
];

export function BottomNav() {
  const { isDark } = useTheme();
  const location = useLocation();

  return (
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 480,
        backgroundColor: 'var(--qs-nav-bg)',
        borderTop: '1px solid var(--qs-nav-border)',
        height: 64,
        display: 'flex',
        alignItems: 'stretch',
        zIndex: 50,
      }}
    >
      {tabs.map(({ to, label, icon: Icon, exact }) => {
        const isActive = exact ? location.pathname === to : location.pathname.startsWith(to);
        const color = isActive ? 'var(--qs-accent)' : 'var(--qs-nav-inactive)';
        return (
          <NavLink
            key={to}
            to={to}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              color,
              textDecoration: 'none',
              transition: 'color 200ms',
              minHeight: 44,
              outline: 'none',
            }}
            aria-label={label}
          >
            <Icon
              size={20}
              strokeWidth={1.5}
              color={isActive ? (isDark ? '#6BA898' : '#457468') : undefined}
            />
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 11,
                fontWeight: isActive ? 500 : 400,
                color,
                lineHeight: 1,
              }}
            >
              {label}
            </span>
          </NavLink>
        );
      })}
    </nav>
  );
}
