import React, { useState } from 'react';
import { MockDataProvider } from './hooks/useMockData';
import { CinematicLoader } from './components/CinematicLoader';
import { LandingPage } from './components/LandingPage';
import { AuthScreen } from './components/AuthScreen';
import { DashboardShell } from './components/DashboardShell';

type AppState = 'loading' | 'landing' | 'auth' | 'dashboard';

function AppContent() {
  const [appState, setAppState] = useState<AppState>('loading');

  return (
    <>
      {appState === 'loading' && (
        <CinematicLoader onComplete={() => setAppState('landing')} />
      )}
      {appState === 'landing' && (
        <LandingPage onEnterApp={() => setAppState('auth')} />
      )}
      {appState === 'auth' && (
        <AuthScreen onAuthSuccess={() => setAppState('dashboard')} />
      )}
      {appState === 'dashboard' && (
        <DashboardShell onLogout={() => setAppState('landing')} />
      )}
    </>
  );
}

function App() {
  return (
    <MockDataProvider>
      <AppContent />
    </MockDataProvider>
  );
}

export default App;
