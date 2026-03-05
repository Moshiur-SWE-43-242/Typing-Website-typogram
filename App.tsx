
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { User, AppSettings } from './types';
import Landing from './pages/Landing.tsx';
import Register from './pages/Register.tsx';
import EmailVerification from './pages/EmailVerification.tsx';
import PasswordCreation from './pages/PasswordCreation.tsx';
import Login from './pages/Login.tsx';
import Dashboard from './pages/Dashboard.tsx';
import TypingTest from './pages/TypingTest.tsx';
import ResultDisplay from './pages/ResultDisplay.tsx';
import Leaderboard from './pages/Leaderboard.tsx';
import CertificatePage from './pages/CertificatePage.tsx';
import HelpPage from './pages/HelpPage.tsx';
import ProfilePage from './pages/ProfilePage.tsx';
import SettingsPage from './pages/SettingsPage.tsx';
import AboutPage from './pages/AboutPage.tsx';
import AdminContestManager from './pages/AdminContestManager.tsx';
import PricingPage from './pages/PricingPage.tsx';
import CareersPage from './pages/CareersPage.tsx';
import ContactPage from './pages/ContactPage.tsx';
import LegalPage from './pages/LegalPage.tsx';
import Splash from './components/Splash.tsx';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [appSettings, setAppSettings] = useState<AppSettings>({
    theme: 'dark',
    language: 'en',
    soundEnabled: true,
    notificationsEnabled: true,
    aiEnabled: true,
    aiRateLimit: 10,
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('typogram_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    
    const storedSettings = localStorage.getItem('typogram_settings');
    if (storedSettings) {
      setAppSettings(JSON.parse(storedSettings));
    }

    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem('typogram_settings', JSON.stringify(appSettings));
    // Apply theme to document element for global styling
    if (appSettings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [appSettings]);

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    localStorage.setItem('typogram_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('typogram_user');
  };

  if (loading) return <Splash />;

  const themeClass = appSettings.theme === 'dark' ? 'dark' : 'light';

  return (
    <HashRouter>
      <div className={`${themeClass} min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300`}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/legal" element={<LegalPage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-email" element={<EmailVerification />} />
          <Route path="/create-password" element={<PasswordCreation onComplete={handleUpdateUser} />} />
          <Route path="/login" element={<Login onLogin={handleUpdateUser} />} />
          
          <Route path="/dashboard" element={user ? <Dashboard user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
          <Route path="/test" element={user ? <TypingTest user={user} /> : <Navigate to="/login" />} />
          <Route path="/results" element={user ? <ResultDisplay user={user} setUser={handleUpdateUser} /> : <Navigate to="/login" />} />
          <Route path="/leaderboard" element={user ? <Leaderboard user={user} /> : <Navigate to="/login" />} />
          <Route path="/certificates" element={user ? <CertificatePage user={user} /> : <Navigate to="/login" />} />
          <Route path="/help" element={user ? <HelpPage user={user} /> : <Navigate to="/login" />} />
          <Route path="/profile" element={user ? <ProfilePage user={user} setUser={handleUpdateUser} /> : <Navigate to="/login" />} />
          <Route path="/settings" element={user ? <SettingsPage user={user} settings={appSettings} setSettings={setAppSettings} onLogout={handleLogout} /> : <Navigate to="/login" />} />
          <Route path="/social" element={user ? <ProfilePage user={user} setUser={handleUpdateUser} /> : <Navigate to="/login" />} />
          <Route path="/admin/contests" element={user && (user.role === 'ADMIN' || user.role === 'OWNER') ? <AdminContestManager user={user} /> : <Navigate to="/dashboard" />} />
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;
