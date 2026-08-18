import React from 'react';
import { useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/common/Toast';
import { AICareerAssistant } from './components/ai/AICareerAssistant';

// Pages
import { LandingPage } from './pages/LandingPage';
import { AuthPages } from './pages/AuthPages';
import { StudentDashboard } from './pages/StudentDashboard';
import { SkillsPage } from './pages/SkillsPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AssessmentsPage } from './pages/AssessmentsPage';
import { MentorsPage } from './pages/MentorsPage';
import { ResumeAnalyzerPage } from './pages/ResumeAnalyzerPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { JobsPage } from './pages/JobsPage';
import { RecruiterDashboard } from './pages/RecruiterDashboard';
import { InstitutionDashboard } from './pages/InstitutionDashboard';
import { NotificationsPage } from './pages/NotificationsPage';
import { SettingsPage } from './pages/SettingsPage';

export const App = () => {
  const { currentView } = useApp();

  const isAuthView = ['login', 'register', 'forgot-password'].includes(currentView);
  const isLandingView = currentView === 'landing';

  const renderDashboardContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <StudentDashboard />;
      case 'skills':
        return <SkillsPage />;
      case 'roadmap':
        return <RoadmapPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'assessments':
        return <AssessmentsPage />;
      case 'mentors':
        return <MentorsPage />;
      case 'resume-analyzer':
        return <ResumeAnalyzerPage />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'jobs':
        return <JobsPage />;
      case 'recruiter-dashboard':
        return <RecruiterDashboard />;
      case 'institution-dashboard':
        return <InstitutionDashboard />;
      case 'notifications':
        return <NotificationsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <StudentDashboard />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      {/* Toast notifications container (always mounted) */}
      <ToastContainer />

      {/* Global AI Assistant widget */}
      <AICareerAssistant />

      {/* 1. Auth Pages View */}
      {isAuthView && <AuthPages />}

      {/* 2. Landing Page View */}
      {isLandingView && (
        <>
          <Navbar />
          <main className="flex-1">
            <LandingPage />
          </main>
          <Footer />
        </>
      )}

      {/* 3. Authenticated App / Dashboard Shell */}
      {!isAuthView && !isLandingView && (
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <div className="flex-1 flex">
            <Sidebar />
            <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto overflow-x-hidden">
              {renderDashboardContent()}
            </main>
          </div>
          <Footer />
        </div>
      )}
    </div>
  );
};

export default App;
