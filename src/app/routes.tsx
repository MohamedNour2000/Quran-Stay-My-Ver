import { createBrowserRouter } from 'react-router';
import { Root } from './pages/Root';
import { Home } from './pages/Home';
import { SurahList } from './pages/SurahList';
import { Reading } from './pages/Reading';
import { Streak } from './pages/Streak';
import { Reflect } from './pages/Reflect';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'surah', Component: SurahList },
      { path: 'surah/:id', Component: Reading },
      { path: 'streak', Component: Streak },
      { path: 'reflect', Component: Reflect },
    ],
  },
]);
