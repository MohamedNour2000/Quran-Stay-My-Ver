import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Search, ChevronRight } from 'lucide-react';
import { surahs } from '../data/surahs';
import { useTheme } from '../context/ThemeContext';

export function SurahList() {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const filtered = surahs.filter(s =>
    s.transliteration.toLowerCase().includes(query.toLowerCase()) ||
    s.translation.toLowerCase().includes(query.toLowerCase()) ||
    s.name.includes(query) ||
    String(s.number).includes(query)
  );

  return (
    <div>
      {/* Header */}
      <div
        style={{
          padding: '20px 20px 0',
          position: 'sticky',
          top: 0,
          backgroundColor: 'var(--qs-bg)',
          zIndex: 10,
        }}
      >
        <h1
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 24,
            fontWeight: 700,
            color: 'var(--qs-text)',
            marginBottom: 16,
          }}
        >
          Browse surahs
        </h1>

        {/* Search */}
        <div
          style={{
            position: 'relative',
            marginBottom: 16,
          }}
        >
          <Search
            size={16}
            strokeWidth={1.5}
            color="var(--qs-secondary)"
            style={{
              position: 'absolute',
              left: 14,
              top: '50%',
              transform: 'translateY(-50%)',
              pointerEvents: 'none',
            }}
          />
          <input
            type="search"
            placeholder="Search by name or number…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            style={{
              width: '100%',
              height: 44,
              backgroundColor: 'var(--qs-input-bg)',
              border: `1.5px solid var(--qs-input-border)`,
              borderRadius: 8,
              paddingLeft: 42,
              paddingRight: 16,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 15,
              color: 'var(--qs-text)',
              outline: 'none',
              boxSizing: 'border-box',
            }}
            onFocus={e => { e.target.style.borderColor = 'var(--qs-input-focus)'; }}
            onBlur={e => { e.target.style.borderColor = 'var(--qs-input-border)'; }}
          />
        </div>

        {/* Filter chips */}
        <div
          style={{
            display: 'flex',
            gap: 8,
            paddingBottom: 12,
          }}
        >
          {['All', 'Meccan', 'Medinan', 'Short'].map(f => (
            <button
              key={f}
              onClick={() => {
                if (f === 'Meccan') setQuery('meccan');
                else if (f === 'Medinan') setQuery('medinan');
                else setQuery('');
              }}
              style={{
                height: 32,
                paddingInline: 14,
                borderRadius: 16,
                border: `1px solid var(--qs-card)`,
                backgroundColor: query === f.toLowerCase() || (f === 'All' && !['meccan','medinan'].includes(query.toLowerCase()))
                  ? 'var(--qs-accent)' : 'var(--qs-card)',
                color: query === f.toLowerCase() || (f === 'All' && !['meccan','medinan'].includes(query.toLowerCase()))
                  ? '#fff' : 'var(--qs-secondary)',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 12,
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 200ms',
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div style={{ padding: '4px 20px 0' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, fontWeight: 500, color: 'var(--qs-text)', marginBottom: 8 }}>
              Nothing found.
            </p>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, fontWeight: 300, color: 'var(--qs-secondary)' }}>
              Try a different word, or browse by surah number.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {filtered.map((s, i) => (
              <motion.button
                key={s.number}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(i * 0.02, 0.3), ease: [0, 0, 0.2, 1] }}
                onClick={() => navigate(`/surah/${s.number}`)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '14px 12px',
                  borderRadius: 10,
                  border: 'none',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'background-color 150ms',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--qs-card)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; }}
              >
                {/* Number badge */}
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    backgroundColor: 'var(--qs-card)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 12,
                      color: 'var(--qs-accent)',
                      fontWeight: 400,
                    }}
                  >
                    {s.number}
                  </span>
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 2 }}>
                    <span
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: 15,
                        fontWeight: 500,
                        color: 'var(--qs-text)',
                      }}
                    >
                      {s.transliteration}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Noto Naskh Arabic', serif",
                        fontSize: 16,
                        color: 'var(--qs-text)',
                        fontWeight: 400,
                      }}
                    >
                      {s.name}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: 12,
                        color: 'var(--qs-secondary)',
                      }}
                    >
                      {s.translation}
                    </span>
                    <span style={{ color: 'var(--qs-secondary)', fontSize: 10 }}>·</span>
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 11,
                        color: 'var(--qs-secondary)',
                      }}
                    >
                      {s.verses}v
                    </span>
                    <span style={{ color: 'var(--qs-secondary)', fontSize: 10 }}>·</span>
                    <span
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: 11,
                        color: s.type === 'Meccan' ? 'var(--qs-accent)' : 'var(--qs-secondary)',
                      }}
                    >
                      {s.type}
                    </span>
                  </div>
                </div>

                <ChevronRight size={14} strokeWidth={1.5} color="var(--qs-secondary)" style={{ flexShrink: 0 }} />
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
