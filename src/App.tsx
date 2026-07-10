import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { ToastContainer } from './components/ToastContainer';
import { ConfirmationModal } from './components/ConfirmationModal';

// Pages
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { ProfileEditor } from './pages/ProfileEditor';
import { SkillsPage } from './pages/SkillsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { EducationPage } from './pages/EducationPage';
import { CertificatesPage } from './pages/CertificatesPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { ThemeSettingsPage } from './pages/ThemeSettingsPage';
import { LivePreviewPage } from './pages/LivePreviewPage';
import { NotFoundPage } from './pages/NotFoundPage';

const CMSLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { portfolio, updateThemeSettings, addToast } = usePortfolio();

  // Listen for Ctrl + D globally inside the CMS
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        const nextMode = !portfolio.themeSettings.isDarkMode;
        updateThemeSettings({ isDarkMode: nextMode });
        addToast(`Switched to ${nextMode ? 'Dark' : 'Light'} Mode (Ctrl + D)`, 'info');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [portfolio.themeSettings.isDarkMode]);

  return (
    <div className="min-h-screen bg-[#F5F5F5] dark:bg-[#151515] text-neutral-900 dark:text-neutral-100 flex transition-colors duration-200">
      {/* Sidebar Navigation */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main content viewport */}
      <div 
        className={`
          flex-1 flex flex-col min-w-0 transition-all duration-300
          ${sidebarOpen ? 'md:pl-72' : 'md:pl-20'}
        `}
      >
        <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        
        <main className="flex-1 overflow-y-auto pb-12">
          {children}
        </main>
      </div>
    </div>
  );
};

const AppContent: React.FC = () => {
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [location.pathname]);

  return (
    <>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Live Public Preview */}
        <Route path="/preview" element={<LivePreviewPage />} />

        {/* CMS Internal Dashboard & Editors */}
        <Route
          path="/dashboard"
          element={
            <CMSLayout>
              <Dashboard />
            </CMSLayout>
          }
        />
        <Route
          path="/editor/profile"
          element={
            <CMSLayout>
              <ProfileEditor />
            </CMSLayout>
          }
        />
        <Route
          path="/editor/skills"
          element={
            <CMSLayout>
              <SkillsPage />
            </CMSLayout>
          }
        />
        <Route
          path="/editor/projects"
          element={
            <CMSLayout>
              <ProjectsPage />
            </CMSLayout>
          }
        />
        <Route
          path="/editor/experience"
          element={
            <CMSLayout>
              <ExperiencePage />
            </CMSLayout>
          }
        />
        <Route
          path="/editor/education"
          element={
            <CMSLayout>
              <EducationPage />
            </CMSLayout>
          }
        />
        <Route
          path="/editor/certificates"
          element={
            <CMSLayout>
              <CertificatesPage />
            </CMSLayout>
          }
        />
        <Route
          path="/editor/achievements"
          element={
            <CMSLayout>
              <AchievementsPage />
            </CMSLayout>
          }
        />
        <Route
          path="/editor/settings"
          element={
            <CMSLayout>
              <ThemeSettingsPage />
            </CMSLayout>
          }
        />

        {/* Fallbacks */}
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>

      {/* Global Utilities */}
      <ToastContainer />
      <ConfirmationModal />
    </>
  );
};

export default function App() {
  return (
    <PortfolioProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </PortfolioProvider>
  );
}
