import { useState } from 'react';
import { motion } from 'motion/react';
import { Flame, Trophy, Target, Calendar } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function getCalendarDays(referenceDate: Date, weeks: number = 10) {
  const days: Date[] = [];
  // Go back to the nearest Sunday before `weeks` weeks ago
  const start = new Date(referenceDate);
  start.setDate(start.getDate() - (weeks * 7) + 1);
  // align to Sunday
  const dayOfWeek = start.getDay();
  start.setDate(start.getDate() - dayOfWeek);
  for (let i = 0; i < weeks * 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    days.push(d);
  }
  return days;
}

export function Streak() {
  const { isDark } = useTheme();
  const { streak, updateDailyGoal } = useApp();
  const [goalInput, setGoalInput] = useState(streak.dailyGoal);
  const [showGoalEdit, setShowGoalEdit] = useState(false);

  const today = new Date(2026, 3, 19); // April 19, 2026
  const calDays = getCalendarDays(today, 10);

  const toKey = (d: Date) => d.toISOString().split('T')[0];
  const todayKey = toKey(today);

  // Group by week for the calendar grid
  const weeks: Date[][] = [];
  for (let i = 0; i < calDays.length; i += 7) {
    weeks.push(calDays.slice(i, i + 7));
  }

  // Stats
  const daysThisMonth = calDays.filter(d => {
    return d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
  });
  const readThisMonth = daysThisMonth.filter(d => streak.history[toKey(d)]).length;

  const progressPct = Math.min((streak.todayProgress / streak.dailyGoal) * 100, 100);

  const handleSaveGoal = () => {
    updateDailyGoal(goalInput);
    setShowGoalEdit(false);
  };

  return (
    <div style={{ padding: '20px 20px 0' }}>
      {/* Header */}
      <h1
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 24,
          fontWeight: 700,
          color: 'var(--qs-text)',
          marginBottom: 24,
        }}
      >
        Your streak
      </h1>

      {/* Streak hero */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0, 0, 0.2, 1] }}
        style={{
          backgroundColor: 'var(--qs-card)',
          borderRadius: 16,
          padding: 24,
          marginBottom: 16,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 20,
            backgroundColor: isDark ? '#1E2D1A' : '#FFF3E0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Flame size={36} strokeWidth={1.5} color="#C9943A" />
        </div>
        <div>
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              color: 'var(--qs-secondary)',
              marginBottom: 4,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            Current streak
          </p>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 40,
              fontWeight: 700,
              color: '#C9943A',
              lineHeight: 1,
              marginBottom: 4,
            }}
          >
            {streak.currentStreak}
          </p>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 13,
              color: 'var(--qs-secondary)',
            }}
          >
            days in a row
          </p>
        </div>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08, ease: [0, 0, 0.2, 1] }}
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12,
          marginBottom: 16,
        }}
      >
        {[
          { icon: Trophy, label: 'Longest streak', value: `${streak.longestStreak} days`, color: '#C9943A' },
          { icon: Calendar, label: 'Days this month', value: `${readThisMonth} days`, color: 'var(--qs-accent)' },
        ].map(({ icon: Icon, label, value, color }) => (
          <div
            key={label}
            style={{
              backgroundColor: 'var(--qs-card)',
              borderRadius: 12,
              padding: '16px',
            }}
          >
            <Icon size={18} strokeWidth={1.5} color={color} style={{ marginBottom: 8 }} />
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 18,
                fontWeight: 700,
                color: 'var(--qs-text)',
                marginBottom: 2,
              }}
            >
              {value}
            </p>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 11,
                color: 'var(--qs-secondary)',
              }}
            >
              {label}
            </p>
          </div>
        ))}
      </motion.div>

      {/* Today's progress */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.12, ease: [0, 0, 0.2, 1] }}
        style={{
          backgroundColor: 'var(--qs-card)',
          borderRadius: 12,
          padding: 20,
          marginBottom: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Target size={16} strokeWidth={1.5} color="var(--qs-accent)" />
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 14,
                fontWeight: 500,
                color: 'var(--qs-text)',
              }}
            >
              Today's reading
            </span>
          </div>
          <button
            onClick={() => setShowGoalEdit(!showGoalEdit)}
            style={{
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 12,
              color: 'var(--qs-accent)',
              fontWeight: 500,
              padding: 0,
            }}
          >
            {showGoalEdit ? 'Cancel' : 'Edit goal'}
          </button>
        </div>

        {showGoalEdit ? (
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ flex: 1 }}>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, color: 'var(--qs-secondary)', marginBottom: 6 }}>
                Daily goal (verses)
              </p>
              <input
                type="range"
                min="5"
                max="50"
                step="5"
                value={goalInput}
                onChange={e => setGoalInput(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--qs-accent)' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'var(--qs-secondary)' }}>5</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, fontWeight: 700, color: 'var(--qs-accent)' }}>{goalInput} verses</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'var(--qs-secondary)' }}>50</span>
              </div>
            </div>
            <button
              onClick={handleSaveGoal}
              style={{
                height: 44,
                paddingInline: 20,
                borderRadius: 8,
                border: 'none',
                backgroundColor: 'var(--qs-accent)',
                color: '#fff',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 13,
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Save
            </button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
              <div
                style={{
                  flex: 1,
                  height: 8,
                  backgroundColor: isDark ? '#243020' : '#D4E8E2',
                  borderRadius: 4,
                  overflow: 'hidden',
                }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 1, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  style={{
                    height: '100%',
                    backgroundColor: progressPct >= 100 ? '#C9943A' : 'var(--qs-accent)',
                    borderRadius: 4,
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12,
                  color: 'var(--qs-secondary)',
                  whiteSpace: 'nowrap',
                }}
              >
                {streak.todayProgress}/{streak.dailyGoal}
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 13,
                color: 'var(--qs-secondary)',
              }}
            >
              {progressPct >= 100
                ? 'Goal reached today. Well done.'
                : `${streak.dailyGoal - streak.todayProgress} verses left for today.`}
            </p>
          </>
        )}
      </motion.div>

      {/* Calendar heatmap */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.16, ease: [0, 0, 0.2, 1] }}
        style={{
          backgroundColor: 'var(--qs-card)',
          borderRadius: 12,
          padding: 20,
          marginBottom: 24,
        }}
      >
        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 13,
            fontWeight: 500,
            color: 'var(--qs-text)',
            marginBottom: 16,
          }}
        >
          Reading history
        </p>

        {/* Day labels */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 4 }}>
          {DAYS.map((d, i) => (
            <div
              key={i}
              style={{
                textAlign: 'center',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                color: 'var(--qs-secondary)',
              }}
            >
              {d}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {weeks.map((week, wi) => (
            <div key={wi} style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
              {week.map((day, di) => {
                const key = toKey(day);
                const read = streak.history[key];
                const isToday = key === todayKey;
                const isFuture = day > today;
                const isCurrentMonth = day.getMonth() === today.getMonth();

                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2, delay: (wi * 7 + di) * 0.008 }}
                    title={`${day.toDateString()}${read ? ' — read' : ''}`}
                    style={{
                      aspectRatio: '1',
                      borderRadius: 4,
                      backgroundColor: isFuture
                        ? 'transparent'
                        : read
                        ? (isToday ? '#C9943A' : 'var(--qs-accent)')
                        : isCurrentMonth
                        ? (isDark ? '#1A2820' : '#D9E8E2')
                        : 'transparent',
                      border: isToday ? '2px solid #C9943A' : '1px solid transparent',
                      opacity: isFuture ? 0 : !isCurrentMonth && !read ? 0.3 : 1,
                      cursor: 'default',
                    }}
                  />
                );
              })}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: 16, marginTop: 16, alignItems: 'center' }}>
          {[
            { color: 'var(--qs-accent)', label: 'Read' },
            { color: '#C9943A', label: 'Today' },
            { color: isDark ? '#1A2820' : '#D9E8E2', label: 'Missed' },
          ].map(({ color, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, backgroundColor: color }} />
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, color: 'var(--qs-secondary)' }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Motivational copy */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        style={{
          textAlign: 'center',
          paddingBottom: 24,
        }}
      >
        <p
          style={{
            fontFamily: "'Amiri', serif",
            fontSize: 24,
            color: 'var(--qs-text)',
            direction: 'rtl',
            lineHeight: 2.2,
            marginBottom: 8,
          }}
        >
          وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ
        </p>
        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 13,
            fontWeight: 300,
            color: 'var(--qs-secondary)',
            lineHeight: 1.6,
            marginBottom: 4,
          }}
        >
          "Whoever places their trust in Allah — He is enough for them."
        </p>
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            color: 'var(--qs-secondary)',
            opacity: 0.7,
          }}
        >
          At-Talaq 65:3
        </p>
      </motion.div>
    </div>
  );
}
