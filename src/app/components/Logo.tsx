import { useTheme } from '../context/ThemeContext';

interface LogoProps {
  size?: number;
  showWordmark?: boolean;
  forceLight?: boolean;
}

export function SteadfastMark({ size = 48, forceLight = false }: { size?: number; forceLight?: boolean }) {
  const { isDark } = useTheme();
  const dark = !forceLight && isDark;

  const markFill = dark ? '#A8C5BC' : '#457468';
  const nuqtaFill = '#C9943A';

  // Scale factor relative to 160x260 viewBox
  const scale = size / 160;
  const h = 260 * scale;

  return (
    <svg
      width={size}
      height={h}
      viewBox="0 0 160 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Quran Stay mark"
      role="img"
    >
      <defs>
        <linearGradient id={`mihrab-${size}`} x1="80" y1="160" x2="80" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C9943A" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#C9943A" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Mihrab gradient — arch interior, background layer */}
      <path
        d="M 14,260 Q 14,200 80,160 Q 146,200 146,260 Z"
        fill={`url(#mihrab-${size})`}
      />
      {/* Bookmark body — flat sage fill, with V-notch (Mihrab) */}
      <path
        d="M 8,0 Q 0,0 0,8 L 0,260 L 14,260 Q 14,200 80,160 Q 146,200 146,260 L 160,260 L 160,8 Q 160,0 152,0 Z"
        fill={markFill}
      />
      {/* Nuqta — tiny gold rhombus at arch apex */}
      <polygon
        points="80,150 89,160 80,170 71,160"
        fill={nuqtaFill}
      />
    </svg>
  );
}

export function Logo({ size = 48, showWordmark = true }: LogoProps) {
  const { isDark } = useTheme();
  const wordmarkColor = isDark ? '#E8E0D4' : '#1A1A1A';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <SteadfastMark size={size} />
      {showWordmark && (
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: 20,
            color: wordmarkColor,
            letterSpacing: '-0.01em',
            lineHeight: 1,
          }}
        >
          Quran Stay
        </span>
      )}
    </div>
  );
}
