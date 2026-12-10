import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SpectralPreview } from './components/SpectralPreview';
import { About } from './components/About';
import { Objectives } from './components/Objectives';
import { ImageStory } from './components/ImageStory';
import { Workflow } from './components/Workflow';
import { StudyArea } from './components/StudyArea';
import { Technologies } from './components/Technologies';
import { ProjectStatus } from './components/ProjectStatus';
import { Team } from './components/Team';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { DownloadModal } from './components/DownloadModal';
import { LoginPage, UserSession } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import { demoLogin } from './services/api';

export default function App() {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [user, setUser] = useState<UserSession | null>(() => {
    try {
      const raw = localStorage.getItem('terra_user_v1');
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed?.access_token ? parsed : null;
    } catch {
      return null;
    }
  });
  const [view, setView] = useState<'landing' | 'login' | 'dashboard'>('landing');
  const [dashboardTab, setDashboardTab] = useState<'analyze' | 'history'>('analyze');

  const handleLaunchApp = () => {
    setDashboardTab('analyze');
    setView(user ? 'dashboard' : 'login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = async (target: 'login' | 'dashboard' | 'history') => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (target === 'login') {
      setView('login');
      return;
    }
    if (!user) {
      try {
        const auth = await demoLogin('Forest Officer');
        const demoUser: UserSession = {
          name: auth.user.full_name,
          email: auth.user.email,
          role: auth.user.role,
          organization: auth.user.organization,
          access_token: auth.access_token,
        };
        setUser(demoUser);
        localStorage.setItem('terra_user_v1', JSON.stringify(demoUser));
      } catch {
        setView('login');
        return;
      }
    }
    setDashboardTab(target === 'history' ? 'history' : 'analyze');
    setView('dashboard');
  };

  const handleLogin = (session: UserSession) => {
    setUser(session);
    localStorage.setItem('terra_user_v1', JSON.stringify(session));
    setDashboardTab('analyze');
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('terra_user_v1');
    setView('login');
  };

  if (view === 'login') {
    return (
      <LoginPage
        onLogin={handleLogin}
        onBack={() => setView('landing')}
      />
    );
  }

  if (view === 'dashboard' && user) {
    return (
      <Dashboard
        user={user}
        onLogout={handleLogout}
        onBackToLanding={() => setView('landing')}
        initialTab={dashboardTab}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#080F0B] text-[#F4F4EA] selection:bg-[#B6F36B]/25 selection:text-[#B6F36B] font-sans">
      {/* Top Navigation */}
      <Navbar
        onOpenDownload={() => setDownloadModalOpen(true)}
        onLaunchApp={handleLaunchApp}
        onNavigate={handleNavigate}
      />

      {/* Main Sections */}
      <main>
        {/* Section 02: Cinematic Hero */}
        <Hero />

        {/* Interactive Spectral Band Explorer (Reference-inspired) */}
        <SpectralPreview />

        {/* Section 03: About the Project */}
        <About />

        {/* Section 04: Project Objectives */}
        <Objectives />

        {/* Section 05: Earth from Above Editorial Gallery */}
        <ImageStory />

        {/* Section 06: How It Works / Methodology */}
        <Workflow />

        {/* Section 07: Study Location (Joda, Odisha) */}
        <StudyArea />

        {/* Section 08: Technology Stack */}
        <Technologies />

        {/* Section 09: Research Progress */}
        <ProjectStatus />

        {/* Section 10: Meet the Team */}
        <Team />

        {/* Section 11: Final Editorial Call to Action */}
        <FinalCTA onOpenDownload={() => setDownloadModalOpen(true)} />
      </main>

      {/* Section 12: Premium Dark Footer */}
      <Footer onOpenDownload={() => setDownloadModalOpen(true)} />

      {/* Download Source Code Modal (.ZIP) */}
      <DownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />
    </div>
  );
}
