import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Bookmark {
  surahNumber: number;
  surahName: string;
  verseNumber: number;
  arabic: string;
  translation: string;
  savedAt: string;
}

export interface ReadingProgress {
  surahNumber: number;
  surahName: string;
  verseNumber: number;
  totalVerses: number;
  timestamp: string;
}

export interface Reflection {
  id: string;
  date: string;
  text: string;
  surahRef?: string;
  verseRef?: string;
}

export interface StreakData {
  history: Record<string, boolean>;
  currentStreak: number;
  longestStreak: number;
  todayProgress: number;
  dailyGoal: number;
}

interface AppContextType {
  bookmarks: Bookmark[];
  addBookmark: (b: Omit<Bookmark, 'savedAt'>) => void;
  removeBookmark: (surahNumber: number, verseNumber: number) => void;
  isBookmarked: (surahNumber: number, verseNumber: number) => boolean;
  readingProgress: ReadingProgress | null;
  updateReadingProgress: (surahNumber: number, surahName: string, verseNumber: number, totalVerses: number) => void;
  streak: StreakData;
  updateDailyGoal: (goal: number) => void;
  reflections: Reflection[];
  addReflection: (text: string, surahRef?: string, verseRef?: string) => void;
  deleteReflection: (id: string) => void;
}

const generateMockStreak = (): StreakData => {
  const history: Record<string, boolean> = {};
  const today = new Date(2026, 3, 19);
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    history[d.toISOString().split('T')[0]] = true;
  }
  const pattern = [1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1];
  for (let i = 0; i < pattern.length; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - (8 + i));
    history[d.toISOString().split('T')[0]] = pattern[i] === 1;
  }
  return { history, currentStreak: 7, longestStreak: 21, todayProgress: 12, dailyGoal: 20 };
};

const defaultReflections: Reflection[] = [
  {
    id: '1',
    date: '2026-04-17',
    text: 'The verse about patience in Al-Baqarah resonated deeply today. There is so much ease waiting after hardship.',
    surahRef: 'Al-Baqarah',
    verseRef: '2:286',
  },
  {
    id: '2',
    date: '2026-04-15',
    text: "Reading Al-Inshirah this morning felt like a gift. 'With hardship comes ease' — said twice, for emphasis. A reminder I needed.",
    surahRef: 'Al-Inshirah',
    verseRef: '94:5–6',
  },
];

const AppContext = createContext<AppContextType>({} as AppContextType);

export function AppProvider({ children }: { children: ReactNode }) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(() => {
    try { return JSON.parse(localStorage.getItem('qs-bookmarks') || '[]'); } catch { return []; }
  });
  const [readingProgress, setReadingProgress] = useState<ReadingProgress | null>(() => {
    try { return JSON.parse(localStorage.getItem('qs-progress') || 'null'); } catch { return null; }
  });
  const [streak, setStreak] = useState<StreakData>(() => {
    try {
      const s = localStorage.getItem('qs-streak');
      return s ? JSON.parse(s) : generateMockStreak();
    } catch { return generateMockStreak(); }
  });
  const [reflections, setReflections] = useState<Reflection[]>(() => {
    try {
      const s = localStorage.getItem('qs-reflections');
      return s ? JSON.parse(s) : defaultReflections;
    } catch { return defaultReflections; }
  });

  useEffect(() => { localStorage.setItem('qs-bookmarks', JSON.stringify(bookmarks)); }, [bookmarks]);
  useEffect(() => { localStorage.setItem('qs-progress', JSON.stringify(readingProgress)); }, [readingProgress]);
  useEffect(() => { localStorage.setItem('qs-streak', JSON.stringify(streak)); }, [streak]);
  useEffect(() => { localStorage.setItem('qs-reflections', JSON.stringify(reflections)); }, [reflections]);

  const addBookmark = (b: Omit<Bookmark, 'savedAt'>) => {
    setBookmarks(prev => [
      { ...b, savedAt: new Date().toISOString() },
      ...prev.filter(x => !(x.surahNumber === b.surahNumber && x.verseNumber === b.verseNumber)),
    ]);
  };

  const removeBookmark = (surahNumber: number, verseNumber: number) => {
    setBookmarks(prev => prev.filter(b => !(b.surahNumber === surahNumber && b.verseNumber === verseNumber)));
  };

  const isBookmarked = (surahNumber: number, verseNumber: number) =>
    bookmarks.some(b => b.surahNumber === surahNumber && b.verseNumber === verseNumber);

  const updateReadingProgress = (surahNumber: number, surahName: string, verseNumber: number, totalVerses: number) => {
    setReadingProgress({ surahNumber, surahName, verseNumber, totalVerses, timestamp: new Date().toISOString() });
    setStreak(prev => ({ ...prev, todayProgress: Math.min(prev.todayProgress + 1, prev.dailyGoal * 2) }));
  };

  const updateDailyGoal = (goal: number) => setStreak(prev => ({ ...prev, dailyGoal: goal }));

  const addReflection = (text: string, surahRef?: string, verseRef?: string) => {
    setReflections(prev => [
      { id: Date.now().toString(), date: new Date(2026, 3, 19).toISOString().split('T')[0], text, surahRef, verseRef },
      ...prev,
    ]);
  };

  const deleteReflection = (id: string) => setReflections(prev => prev.filter(r => r.id !== id));

  return (
    <AppContext.Provider value={{
      bookmarks, addBookmark, removeBookmark, isBookmarked,
      readingProgress, updateReadingProgress,
      streak, updateDailyGoal,
      reflections, addReflection, deleteReflection,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
