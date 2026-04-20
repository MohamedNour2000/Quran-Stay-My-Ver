import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PenLine, Trash2, BookOpen, ChevronDown, ChevronUp, Plus, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function formatDate(dateStr: string) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export function Reflect() {
  const { isDark } = useTheme();
  const { reflections, addReflection, deleteReflection } = useApp();
  const [writing, setWriting] = useState(false);
  const [text, setText] = useState('');
  const [surahRef, setSurahRef] = useState('');
  const [verseRef, setVerseRef] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!text.trim()) return;
    addReflection(text.trim(), surahRef.trim() || undefined, verseRef.trim() || undefined);
    setText('');
    setSurahRef('');
    setVerseRef('');
    setWriting(false);
  };

  return (
    <div style={{ padding: '20px 20px 0' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <h1
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 24,
            fontWeight: 700,
            color: 'var(--qs-text)',
          }}
        >
          Reflections
        </h1>
        {!writing && (
          <button
            onClick={() => setWriting(true)}
            style={{
              height: 44,
              paddingInline: 16,
              borderRadius: 8,
              border: 'none',
              backgroundColor: 'var(--qs-accent)',
              color: '#fff',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 13,
              fontWeight: 500,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Plus size={16} strokeWidth={1.5} />
            New
          </button>
        )}
      </div>

      {/* Compose area */}
      <AnimatePresence>
        {writing && (
          <motion.div
            initial={{ opacity: 0, y: -12, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -12, height: 0 }}
            transition={{ duration: 0.3, ease: [0, 0, 0.2, 1] }}
            style={{
              backgroundColor: 'var(--qs-card)',
              borderRadius: 12,
              padding: 20,
              marginBottom: 20,
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 14,
                  fontWeight: 500,
                  color: 'var(--qs-text)',
                }}
              >
                Your thoughts are waiting.
              </p>
              <button
                onClick={() => { setWriting(false); setText(''); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--qs-secondary)' }}
                aria-label="Close"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Whenever you're ready to reflect, this is where it lives…"
              rows={5}
              autoFocus
              style={{
                width: '100%',
                backgroundColor: 'var(--qs-input-bg)',
                border: `1.5px solid var(--qs-input-border)`,
                borderRadius: 8,
                padding: '12px 14px',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 15,
                color: 'var(--qs-text)',
                lineHeight: 1.7,
                resize: 'none',
                outline: 'none',
                boxSizing: 'border-box',
                marginBottom: 12,
              }}
              onFocus={e => { e.target.style.borderColor = 'var(--qs-input-focus)'; }}
              onBlur={e => { e.target.style.borderColor = 'var(--qs-input-border)'; }}
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
              <input
                type="text"
                placeholder="Surah (optional)"
                value={surahRef}
                onChange={e => setSurahRef(e.target.value)}
                style={{
                  height: 44,
                  backgroundColor: 'var(--qs-input-bg)',
                  border: `1.5px solid var(--qs-input-border)`,
                  borderRadius: 8,
                  paddingInline: 14,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 13,
                  color: 'var(--qs-text)',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
                onFocus={e => { e.target.style.borderColor = 'var(--qs-input-focus)'; }}
                onBlur={e => { e.target.style.borderColor = 'var(--qs-input-border)'; }}
              />
              <input
                type="text"
                placeholder="Verse ref (optional)"
                value={verseRef}
                onChange={e => setVerseRef(e.target.value)}
                style={{
                  height: 44,
                  backgroundColor: 'var(--qs-input-bg)',
                  border: `1.5px solid var(--qs-input-border)`,
                  borderRadius: 8,
                  paddingInline: 14,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 13,
                  color: 'var(--qs-text)',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
                onFocus={e => { e.target.style.borderColor = 'var(--qs-input-focus)'; }}
                onBlur={e => { e.target.style.borderColor = 'var(--qs-input-border)'; }}
              />
            </div>

            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button
                onClick={() => { setWriting(false); setText(''); }}
                style={{
                  height: 44,
                  paddingInline: 20,
                  borderRadius: 8,
                  border: `1.5px solid var(--qs-input-border)`,
                  backgroundColor: 'transparent',
                  color: 'var(--qs-secondary)',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                Discard
              </button>
              <button
                onClick={handleSubmit}
                disabled={!text.trim()}
                style={{
                  height: 44,
                  paddingInline: 24,
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: text.trim() ? 'var(--qs-accent)' : 'var(--qs-card)',
                  color: text.trim() ? '#fff' : 'var(--qs-secondary)',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: text.trim() ? 'pointer' : 'default',
                  transition: 'all 200ms',
                }}
              >
                Save reflection
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reflections list */}
      <AnimatePresence mode="popLayout">
        {reflections.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              backgroundColor: 'var(--qs-card)',
              borderRadius: 12,
              padding: '48px 24px',
              textAlign: 'center',
              marginBottom: 24,
            }}
          >
            {/* Empty state illustration */}
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style={{ margin: '0 auto 20px', display: 'block' }}>
              <rect x="10" y="12" width="60" height="56" rx="6" stroke="var(--qs-accent)" strokeWidth="1.5" fill="none" />
              <path d="M 24 28 L 56 28" stroke="var(--qs-gold)" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 24 38 L 48 38" stroke="var(--qs-gold)" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.6" />
              <circle cx="60" cy="60" r="12" fill="var(--qs-accent)" />
              <path d="M 56 60 L 60 64 L 66 57" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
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
              Your thoughts are waiting.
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
              Whenever you're ready to reflect, this is where it lives.
            </p>
            <button
              onClick={() => setWriting(true)}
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
              Start reading
            </button>
          </motion.div>
        ) : (
          reflections.map((r, i) => {
            const isOpen = expanded === r.id;
            const isDeleting = confirmDelete === r.id;

            return (
              <motion.div
                key={r.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.05, ease: [0, 0, 0.2, 1] }}
                style={{
                  backgroundColor: 'var(--qs-card)',
                  borderRadius: 12,
                  marginBottom: 10,
                  overflow: 'hidden',
                }}
              >
                {/* Header row */}
                <button
                  onClick={() => setExpanded(isOpen ? null : r.id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    padding: '16px 16px',
                    border: 'none',
                    backgroundColor: 'transparent',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: isDark ? '#1E3020' : '#E0EDE8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    <PenLine size={16} strokeWidth={1.5} color="var(--qs-accent)" />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: 14,
                        color: 'var(--qs-text)',
                        lineHeight: 1.6,
                        overflow: 'hidden',
                        display: isOpen ? 'block' : '-webkit-box',
                        WebkitLineClamp: isOpen ? undefined : 2,
                        WebkitBoxOrient: isOpen ? undefined : 'vertical',
                        marginBottom: 6,
                      } as React.CSSProperties}
                    >
                      {r.text}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 11,
                          color: 'var(--qs-secondary)',
                        }}
                      >
                        {formatDate(r.date)}
                      </span>
                      {r.surahRef && (
                        <>
                          <span style={{ color: 'var(--qs-secondary)', fontSize: 10 }}>·</span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <BookOpen size={11} strokeWidth={1.5} color="var(--qs-accent)" />
                            <span
                              style={{
                                fontFamily: "'Plus Jakarta Sans', sans-serif",
                                fontSize: 11,
                                color: 'var(--qs-accent)',
                              }}
                            >
                              {r.surahRef}{r.verseRef ? ` ${r.verseRef}` : ''}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  <div style={{ flexShrink: 0, marginTop: 4 }}>
                    {isOpen
                      ? <ChevronUp size={16} strokeWidth={1.5} color="var(--qs-secondary)" />
                      : <ChevronDown size={16} strokeWidth={1.5} color="var(--qs-secondary)" />
                    }
                  </div>
                </button>

                {/* Expanded actions */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0, 0, 0.2, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        style={{
                          padding: '0 16px 16px',
                          borderTop: `1px solid ${isDark ? '#1A2820' : '#D4E8E2'}`,
                          paddingTop: 12,
                        }}
                      >
                        {isDeleting ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <p style={{ flex: 1, fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, color: 'var(--qs-secondary)' }}>
                              Remove this reflection?
                            </p>
                            <button
                              onClick={() => setConfirmDelete(null)}
                              style={{
                                height: 36, paddingInline: 14, borderRadius: 6,
                                border: `1px solid var(--qs-input-border)`, backgroundColor: 'transparent',
                                color: 'var(--qs-secondary)', fontFamily: "'Plus Jakarta Sans', sans-serif",
                                fontSize: 12, cursor: 'pointer',
                              }}
                            >
                              Keep it
                            </button>
                            <button
                              onClick={() => { deleteReflection(r.id); setConfirmDelete(null); setExpanded(null); }}
                              style={{
                                height: 36, paddingInline: 14, borderRadius: 6,
                                border: 'none', backgroundColor: '#9B4444',
                                color: '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif",
                                fontSize: 12, cursor: 'pointer', fontWeight: 500,
                              }}
                            >
                              Remove
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmDelete(r.id)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 6,
                              border: 'none',
                              background: 'none',
                              cursor: 'pointer',
                              color: 'var(--qs-secondary)',
                              fontFamily: "'Plus Jakarta Sans', sans-serif",
                              fontSize: 12,
                              padding: 0,
                            }}
                          >
                            <Trash2 size={13} strokeWidth={1.5} />
                            Remove
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })
        )}
      </AnimatePresence>

      {/* Closing bismillah-style note */}
      <div style={{ textAlign: 'center', padding: '24px 0 16px' }}>
        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 13,
            fontWeight: 300,
            color: 'var(--qs-secondary)',
            fontStyle: 'italic',
            lineHeight: 1.6,
          }}
        >
          For the easy days, the hard days, and everything between.
        </p>
      </div>
    </div>
  );
}