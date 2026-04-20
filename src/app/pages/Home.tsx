import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Moon, Sun, Bookmark, ChevronRight, Flame, BookOpen, ArrowRight } from 'lucide-react';
import { Logo } from '../components/Logo';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';
import { featuredVerses } from '../data/verses';
import { surahs } from '../data/surahs';

function getGreeting() {
  const h = new Date().getHours();
  if (h >= 4 && h < 12) return { en: 'Good morning.', ar: 'صباح النور' };
  if (h >= 12 && h < 17) return { en: 'Good afternoon.', ar: 'مساء الخير' };
  if (h >= 17 && h < 21) return { en: 'Good evening.', ar: 'مساء النور' };
  return { en: 'A quiet moment.', ar: 'لحظة هادئة' };
}

export function Home() {
  const { theme, setTheme, isDark } = useTheme();
  const { bookmarks, readingProgress, streak } = useApp();
  const navigate = useNavigate();
  const greeting = getGreeting();
  const [verseIndex] = useState(() => Math.floor(Math.random() * featuredVerses.length));
  const featured = featuredVerses[verseIndex];
  const progressPct = Math.min((streak.todayProgress / streak.dailyGoal) * 100, 100);
  const continuesurah = readingProgress
    ? surahs.find(s => s.number === readingProgress.surahNumber)
    : surahs[1]; // Al-Baqarah default

  return (
    <div style={{ padding: '0 0 8px' }}>
      {/* Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '20px 20px 16px',
        }}
      >
        <Logo size={32} showWordmark />
        <button
          onClick={() => setTheme(theme === 'parchment' ? 'night-forest' : 'parchment')}
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            border: 'none',
            backgroundColor: 'var(--qs-card)',
            color: 'var(--qs-text)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {isDark
            ? <Sun size={18} strokeWidth={1.5} color="var(--qs-accent)" />
            : <Moon size={18} strokeWidth={1.5} color="var(--qs-accent)" />
          }
        </button>
      </header>

      <div style={{ padding: '0 20px' }}>
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0, 0, 0.2, 1] }}
          style={{ marginBottom: 24 }}
        >
          <p
            style={{
              fontFamily: "'Noto Naskh Arabic', serif",
              fontSize: 20,
              color: 'var(--qs-secondary)',
              marginBottom: 4,
              textAlign: 'right',
            }}
          >
            {greeting.ar}
          </p>
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 28,
              fontWeight: 700,
              color: 'var(--qs-text)',
              lineHeight: 1.3,
            }}
          >
            {greeting.en}
          </h1>
        </motion.div>

        {/* Featured Verse */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0, 0, 0.2, 1] }}
          style={{
            backgroundColor: 'var(--qs-card)',
            borderRadius: 12,
            padding: 20,
            marginBottom: 16,
          }}
        >
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 11,
              fontWeight: 500,
              color: 'var(--qs-accent)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Today's verse
          </p>
          <p
            style={{
              fontFamily: "'Amiri', serif",
              fontSize: 28,
              color: 'var(--qs-text)',
              lineHeight: 2.2,
              textAlign: 'right',
              direction: 'rtl',
              letterSpacing: '0.02em',
              marginBottom: 16,
            }}
          >
            {featured.arabic}
          </p>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 15,
              color: 'var(--qs-text)',
              lineHeight: 1.6,
              marginBottom: 8,
            }}
          >
            "{featured.translation}"
          </p>
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              color: 'var(--qs-secondary)',
            }}
          >
            {featured.reference}
          </p>
        </motion.div>

        {/* Streak Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15, ease: [0, 0, 0.2, 1] }}
          style={{
            backgroundColor: 'var(--qs-card)',
            borderRadius: 12,
            padding: 20,
            marginBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Flame size={20} strokeWidth={1.5} color="#C9943A" />
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#C9943A',
                }}
              >
                {streak.currentStreak} days
              </span>
            </div>
            <button
              onClick={() => navigate('/streak')}
              style={{
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                color: 'var(--qs-accent)',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 13,
                fontWeight: 500,
                padding: 0,
              }}
            >
              View streak <ChevronRight size={14} strokeWidth={1.5} />
            </button>
          </div>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 13,
              color: 'var(--qs-secondary)',
              marginBottom: 12,
              lineHeight: 1.6,
            }}
          >
            Your streak is strong. Keep reading.
          </p>
          {/* Progress bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                flex: 1,
                height: 6,
                backgroundColor: isDark ? '#243020' : '#D4E8E2',
                borderRadius: 3,
                overflow: 'hidden',
              }}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
                style={{
                  height: '100%',
                  backgroundColor: 'var(--qs-accent)',
                  borderRadius: 3,
                }}
              />
            </div>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                color: 'var(--qs-secondary)',
                whiteSpace: 'nowrap',
              }}
            >
              {streak.todayProgress}/{streak.dailyGoal} verses
            </span>
          </div>
        </motion.div>

        {/* Continue Reading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2, ease: [0, 0, 0.2, 1] }}
          style={{ marginBottom: 24 }}
        >
          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 11,
              fontWeight: 500,
              color: 'var(--qs-secondary)',
              marginBottom: 10,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            Continue reading
          </h2>
          <button
            onClick={() => navigate(`/surah/${continuesurah?.number || 2}`)}
            style={{
              width: '100%',
              backgroundColor: 'var(--qs-card)',
              border: 'none',
              borderRadius: 12,
              padding: '16px 20px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'opacity 150ms',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  backgroundColor: 'var(--qs-accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <BookOpen size={18} strokeWidth={1.5} color="#fff" />
              </div>
              <div style={{ textAlign: 'left' }}>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 15,
                    fontWeight: 500,
                    color: 'var(--qs-text)',
                    marginBottom: 2,
                  }}
                >
                  {continuesurah?.transliteration}
                </p>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 12,
                    color: 'var(--qs-secondary)',
                  }}
                >
                  {readingProgress
                    ? `Verse ${readingProgress.verseNumber} of ${readingProgress.totalVerses}`
                    : `${continuesurah?.verses} verses · ${continuesurah?.type}`
                  }
                </p>
              </div>
            </div>
            <ArrowRight size={18} strokeWidth={1.5} color="var(--qs-accent)" />
          </button>
        </motion.div>

        {/* Saved Verses */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25, ease: [0, 0, 0.2, 1] }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 11,
                fontWeight: 500,
                color: 'var(--qs-secondary)',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Saved verses
            </h2>
            {bookmarks.length > 0 && (
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  color: 'var(--qs-secondary)',
                }}
              >
                {bookmarks.length}
              </span>
            )}
          </div>

          <AnimatePresence mode="wait">
            {bookmarks.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  backgroundColor: 'var(--qs-card)',
                  borderRadius: 12,
                  padding: '32px 20px',
                  textAlign: 'center',
                }}
              >
                {/* Empty state illustration */}
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style={{ margin: '0 auto 16px' }}>
                  <rect x="16" y="8" width="32" height="48" rx="4" stroke="var(--qs-accent)" strokeWidth="1.5" fill="none" />
                  <path d="M 22 56 L 32 46 L 42 56" stroke="var(--qs-accent)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M 24 20 L 40 20" stroke="var(--qs-gold)" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M 24 27 L 36 27" stroke="var(--qs-gold)" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 15,
                    fontWeight: 500,
                    color: 'var(--qs-text)',
                    marginBottom: 8,
                  }}
                >
                  Nothing saved yet.
                </p>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 13,
                    fontWeight: 300,
                    color: 'var(--qs-secondary)',
                    lineHeight: 1.6,
                    marginBottom: 20,
                  }}
                >
                  Tap the bookmark icon on any verse to save it here.
                </p>
                <button
                  onClick={() => navigate('/surah')}
                  style={{
                    backgroundColor: 'var(--qs-accent)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 8,
                    padding: '12px 24px',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 14,
                    fontWeight: 500,
                    cursor: 'pointer',
                    minHeight: 44,
                  }}
                >
                  Open a surah
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="bookmarks"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                {bookmarks.slice(0, 3).map(b => (
                  <button
                    key={`${b.surahNumber}-${b.verseNumber}`}
                    onClick={() => navigate(`/surah/${b.surahNumber}`)}
                    style={{
                      backgroundColor: 'var(--qs-card)',
                      border: 'none',
                      borderRadius: 12,
                      padding: '14px 16px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      width: '100%',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <Bookmark size={14} strokeWidth={1.5} color="#C9943A" style={{ marginTop: 2, flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p
                          style={{
                            fontFamily: "'Amiri', serif",
                            fontSize: 18,
                            color: 'var(--qs-text)',
                            direction: 'rtl',
                            textAlign: 'right',
                            lineHeight: 2.2,
                            letterSpacing: '0.02em',
                            marginBottom: 4,
                          }}
                        >
                          {b.arabic}
                        </p>
                        <p
                          style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: 11,
                            color: 'var(--qs-secondary)',
                          }}
                        >
                          {b.surahName} {b.surahNumber}:{b.verseNumber}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Bismillah footer */}
        <div style={{ textAlign: 'center', padding: '32px 0 8px' }}>
          <p
            style={{
              fontFamily: "'Amiri', serif",
              fontSize: 16,
              color: 'var(--qs-secondary)',
              opacity: 0.7,
            }}
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        </div>
      </div>
    </div>
  );
}