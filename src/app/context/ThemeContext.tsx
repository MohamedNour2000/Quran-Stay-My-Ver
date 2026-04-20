import { createContext, useContext, useState, ReactNode } from 'react';

export type Theme = 'parchment' | 'night-forest';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'parchment',
  setTheme: () => {},
  isDark: false,
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    return (localStorage.getItem('qs-theme') as Theme) || 'parchment';
  });

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem('qs-theme', newTheme);
  };

  const isDark = theme === 'night-forest';

  const vars: Record<string, string> = isDark
    ? {
        '--qs-bg': '#0F1A14',
        '--qs-text': '#B8CEC9',
        '--qs-accent': '#6BA898',
        '--qs-card': '#1A2820',
        '--qs-secondary': '#B8CEC9',
        '--qs-mark': '#A8C5BC',
        '--qs-gold': '#C9943A',
        '--qs-nav-bg': '#0F1A14',
        '--qs-nav-border': '#1A2820',
        '--qs-nav-inactive': 'rgba(184,206,201,0.6)',
        '--qs-input-bg': '#1A2820',
        '--qs-input-border': '#1A2820',
        '--qs-input-focus': '#6BA898',
        '--qs-mist': '#1A2820',
        '--qs-ivory': '#1A2820',
        '--qs-slate': '#3D5A54',
      }
    : {
        '--qs-bg': '#F2EDE4',
        '--qs-text': '#1C2B2A',
        '--qs-accent': '#457468',
        '--qs-card': '#E8F0EE',
        '--qs-secondary': '#8B5E3C',
        '--qs-mark': '#457468',
        '--qs-gold': '#C9943A',
        '--qs-nav-bg': '#F2EDE4',
        '--qs-nav-border': '#E8F0EE',
        '--qs-nav-inactive': '#8B5E3C',
        '--qs-input-bg': '#FDFAF4',
        '--qs-input-border': '#E8F0EE',
        '--qs-input-focus': '#457468',
        '--qs-mist': '#E8F0EE',
        '--qs-ivory': '#FDFAF4',
        '--qs-slate': '#3D5A54',
      };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, isDark }}>
      <div
        style={{
          ...(vars as React.CSSProperties),
          backgroundColor: 'var(--qs-bg)',
          color: 'var(--qs-text)',
          minHeight: '100dvh',
          transition: 'background-color 400ms cubic-bezier(0.4,0,0.2,1), color 400ms cubic-bezier(0.4,0,0.2,1)',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
