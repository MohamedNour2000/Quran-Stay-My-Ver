import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Bookmark, BookmarkCheck, Languages, AlignRight } from 'lucide-react';
import { surahs } from '../data/surahs';
import { verseData } from '../data/verses';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';

export function Reading() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { isBookmarked, addBookmark, removeBookmark, updateReadingProgress } = useApp();
  const [showTransliteration, setShowTransliteration] = useState(false);
  const [justBookmarked, setJustBookmarked] = useState<number | null>(null);

  const surahNumber = parseInt(id || '1', 10);
  const surah = surahs.find(s => s.number === surahNumber);
  const data = verseData[surahNumber];

  useEffect(() => {
    if (surah) {
      window.scrollTo(0, 0);
    }
  }, [surahNumber]);

  if (!surah) {
    return (
      <div style={{ padding: 20, textAlign: 'center', paddingTop: 80 }}>
        <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: 'var(--qs-secondary)' }}>Surah not found.</p>
      </div>
    );
  }

  const handleBookmark = (verseNumber: number, arabic: string, translation: string) => {
    if (isBookmarked(surahNumber, verseNumber)) {
      removeBookmark(surahNumber, verseNumber);
    } else {
      addBookmark({
        surahNumber,
        surahName: surah.transliteration,
        verseNumber,
        arabic,
        translation,
      });
      setJustBookmarked(verseNumber);
      setTimeout(() => setJustBookmarked(null), 1500);
    }
    updateReadingProgress(surahNumber, surah.transliteration, verseNumber, surah.verses);
  };

  return (
    <div>
      {/* Header */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          backgroundColor: 'var(--qs-bg)',
          zIndex: 10,
          padding: '16px 20px 12px',
          borderBottom: '1px solid var(--qs-card)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              border: 'none',
              backgroundColor: 'var(--qs-card)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
            aria-label="Go back"
          >
            <ArrowLeft size={18} strokeWidth={1.5} color="var(--qs-text)" />
          </button>

          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <h1
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 18,
                  fontWeight: 700,
                  color: 'var(--qs-text)',
                }}
              >
                {surah.transliteration}
              </h1>
              <span
                style={{
                  fontFamily: "'Noto Naskh Arabic', serif",
                  fontSize: 16,
                  color: 'var(--qs-secondary)',
                }}
              >
                {surah.name}
              </span>
            </div>
            <p
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                color: 'var(--qs-secondary)',
              }}
            >
              {surah.verses} verses · {surah.type}
            </p>
          </div>

          <button
            onClick={() => setShowTransliteration(!showTransliteration)}
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              border: 'none',
              backgroundColor: showTransliteration ? 'var(--qs-accent)' : 'var(--qs-card)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label="Toggle transliteration"
          >
            <Languages size={16} strokeWidth={1.5} color={showTransliteration ? '#fff' : 'var(--qs-text)'} />
          </button>
        </div>
      </div>

      <div style={{ padding: '0 20px' }}>
        {/* Surah header card */}
        <div
          style={{
            textAlign: 'center',
            padding: '28px 20px',
            margin: '16px 0',
            backgroundColor: 'var(--qs-card)',
            borderRadius: 12,
          }}
        >
          <p
            style={{
              fontFamily: "'Noto Naskh Arabic', serif",
              fontSize: 32,
              color: 'var(--qs-text)',
              marginBottom: 8,
              lineHeight: 1.5,
            }}
          >
            {surah.name}
          </p>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 14,
              color: 'var(--qs-secondary)',
              marginBottom: surah.number !== 9 ? 20 : 0,
            }}
          >
            {surah.translation} · {surah.verses} verses · {surah.type}
          </p>
          {/* Bismillah — not shown for At-Tawbah (9) */}
          {surah.number !== 9 && (
            <p
              style={{
                fontFamily: "'Amiri', serif",
                fontSize: 24,
                color: 'var(--qs-text)',
                direction: 'rtl',
                letterSpacing: '0.02em',
                lineHeight: 2.2,
              }}
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
          )}
        </div>

        {/* Verses */}
        {data ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {data.verses.map((verse, i) => {
              const bookmarked = isBookmarked(surahNumber, verse.number);
              const animateBookmark = justBookmarked === verse.number;

              return (
                <motion.div
                  key={verse.number}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05, ease: [0, 0, 0.2, 1] }}
                  style={{
                    padding: '20px 16px',
                    borderRadius: 10,
                    borderBottom: i < data.verses.length - 1 ? `1px solid var(--qs-card)` : 'none',
                    position: 'relative',
                  }}
                >
                  {/* Arabic verse */}
                  <p
                    style={{
                      fontFamily: "'Amiri', serif",
                      fontSize: 28,
                      color: 'var(--qs-text)',
                      direction: 'rtl',
                      textAlign: 'right',
                      lineHeight: 2.2,
                      letterSpacing: '0.02em',
                      marginBottom: 12,
                    }}
                  >
                    {verse.arabic}
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 14,
                        color: 'var(--qs-secondary)',
                        marginRight: 8,
                      }}
                    >
                      ﴿{verse.number}﴾
                    </span>
                  </p>

                  {/* Transliteration */}
                  <AnimatePresence>
                    {showTransliteration && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          fontSize: 13,
                          fontWeight: 300,
                          color: 'var(--qs-secondary)',
                          fontStyle: 'italic',
                          lineHeight: 1.8,
                          marginBottom: 8,
                          overflow: 'hidden',
                        }}
                      >
                        {verse.transliteration}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* Translation */}
                  <p
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 15,
                      color: 'var(--qs-text)',
                      lineHeight: 1.7,
                      marginBottom: 12,
                    }}
                  >
                    {verse.translation}
                  </p>

                  {/* Actions row */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 11,
                        color: 'var(--qs-secondary)',
                      }}
                    >
                      {surah.transliteration} {surah.number}:{verse.number}
                    </span>
                    <button
                      onClick={() => handleBookmark(verse.number, verse.arabic, verse.translation)}
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 8,
                        border: 'none',
                        backgroundColor: 'transparent',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 300ms cubic-bezier(0.4,0,0.2,1)',
                        transform: animateBookmark ? 'scale(1.3)' : 'scale(1)',
                      }}
                      aria-label={bookmarked ? 'Remove bookmark' : 'Save verse'}
                    >
                      {bookmarked
                        ? <BookmarkCheck size={18} strokeWidth={1.5} color="#C9943A" fill="#C9943A" fillOpacity={0.2} />
                        : <Bookmark size={18} strokeWidth={1.5} color="var(--qs-secondary)" />
                      }
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          /* Surah without full verse data */
          <div
            style={{
              backgroundColor: 'var(--qs-card)',
              borderRadius: 12,
              padding: '48px 24px',
              textAlign: 'center',
              margin: '8px 0 24px',
            }}
          >
            {/* Illustrated placeholder */}
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style={{ margin: '0 auto 20px', display: 'block' }}>
              <rect x="12" y="8" width="56" height="64" rx="6" stroke="var(--qs-accent)" strokeWidth="1.5" fill="none" />
              <path d="M 24 24 L 56 24" stroke="var(--qs-gold)" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 24 34 L 56 34" stroke="var(--qs-gold)" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.6" />
              <path d="M 24 44 L 48 44" stroke="var(--qs-gold)" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.3" />
              <path d="M 28 72 L 40 62 L 52 72" stroke="var(--qs-accent)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p
              style={{
                fontFamily: "'Noto Naskh Arabic', serif",
                fontSize: 32,
                color: 'var(--qs-text)',
                lineHeight: 2,
                direction: 'rtl',
                marginBottom: 16,
              }}
            >
              {surah.name}
            </p>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 15,
                fontWeight: 500,
                color: 'var(--qs-text)',
                marginBottom: 8,
              }}
            >
              Full text coming soon.
            </p>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 13,
                fontWeight: 300,
                color: 'var(--qs-secondary)',
                lineHeight: 1.6,
                marginBottom: 24,
              }}
            >
              {surah.transliteration} has {surah.verses} verses. We're adding full verse display for every surah.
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
              Browse surahs
            </button>
          </div>
        )}

        {/* Navigation between surahs */}
        {data && (
          <div style={{ display: 'flex', gap: 12, marginTop: 24, marginBottom: 8 }}>
            {surahNumber > 1 && (
              <button
                onClick={() => navigate(`/surah/${surahNumber - 1}`)}
                style={{
                  flex: 1,
                  height: 48,
                  borderRadius: 8,
                  border: `1.5px solid var(--qs-accent)`,
                  backgroundColor: 'transparent',
                  color: 'var(--qs-accent)',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                ← Previous
              </button>
            )}
            {surahNumber < 114 && (
              <button
                onClick={() => navigate(`/surah/${surahNumber + 1}`)}
                style={{
                  flex: 1,
                  height: 48,
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: 'var(--qs-accent)',
                  color: '#fff',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                Next surah →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
