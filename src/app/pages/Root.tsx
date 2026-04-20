import { Outlet } from 'react-router';
import { BottomNav } from '../components/BottomNav';

export function Root() {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        minHeight: '100dvh',
        backgroundColor: 'var(--qs-bg)',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 480,
          minHeight: '100dvh',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <main
          style={{
            flex: 1,
            overflowY: 'auto',
            paddingBottom: 80,
          }}
        >
          <Outlet />
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
