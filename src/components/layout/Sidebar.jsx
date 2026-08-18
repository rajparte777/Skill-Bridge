import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Cpu,
  Compass,
  FolderGit2,
  CheckCircle2,
  Users,
  ShieldCheck,
  FileText,
  Briefcase,
  Bell,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Award,
  Layers,
  GraduationCap,
  Building2,
  BarChart3,
  Bot
} from 'lucide-react';

export const Sidebar = () => {
  const {
    currentRole,
    setCurrentRole,
    currentView,
    setCurrentView,
    sidebarCollapsed,
    setSidebarCollapsed,
    mobileMenuOpen,
    setMobileMenuOpen,
    unreadNotificationsCount,
    setIsAiOpen
  } = useApp();

  const studentMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'skills', label: 'My Skills', icon: Cpu, badge: '9 Skills' },
    { id: 'roadmap', label: 'AI Learning Roadmap', icon: Compass, badge: 'AI' },
    { id: 'projects', label: 'Projects', icon: FolderGit2, badge: 'Active' },
    { id: 'assessments', label: 'Assessments', icon: CheckCircle2, badge: 'Verify' },
    { id: 'mentors', label: 'Mentors', icon: Users },
    { id: 'portfolio', label: 'Portfolio', icon: ShieldCheck, badge: 'Verified' },
    { id: 'resume-analyzer', label: 'Resume Analyzer', icon: FileText, badge: '82%' },
    { id: 'jobs', label: 'Career Opportunities', icon: Briefcase, badge: '87% Match' },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotificationsCount > 0 ? `${unreadNotificationsCount}` : null },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const recruiterMenuItems = [
    { id: 'recruiter-dashboard', label: 'Recruiter Dashboard', icon: LayoutDashboard },
    { id: 'recruiter-dashboard', label: 'Candidate Talent Pool', icon: Users, badge: '5 Verified' },
    { id: 'jobs', label: 'Job Postings', icon: Briefcase },
    { id: 'projects', label: 'Student Projects', icon: FolderGit2 },
    { id: 'notifications', label: 'Candidate Alerts', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const institutionMenuItems = [
    { id: 'institution-dashboard', label: 'College Analytics', icon: BarChart3 },
    { id: 'institution-dashboard', label: 'Student Performance', icon: GraduationCap, badge: '1,450' },
    { id: 'projects', label: 'Collaborative Projects', icon: FolderGit2 },
    { id: 'assessments', label: 'Skill Benchmarks', icon: CheckCircle2 },
    { id: 'jobs', label: 'Placement Pipeline', icon: Briefcase, badge: '86%' },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const mentorMenuItems = [
    { id: 'mentors', label: 'Mentor Hub', icon: Users },
    { id: 'projects', label: 'Project Reviews', icon: FolderGit2, badge: '4 Pending' },
    { id: 'assessments', label: 'Assessment Standards', icon: CheckCircle2 },
    { id: 'notifications', label: 'Session Requests', icon: Bell, badge: '1 New' },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const getMenuItems = () => {
    switch (currentRole) {
      case 'recruiter':
        return recruiterMenuItems;
      case 'institution':
        return institutionMenuItems;
      case 'mentor':
        return mentorMenuItems;
      case 'student':
      default:
        return studentMenuItems;
    }
  };

  const menuItems = getMenuItems();

  const handleNavClick = (viewId) => {
    setCurrentView(viewId);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-16 z-40 h-[calc(100vh-4rem)] bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800/80 transition-all duration-300 ease-in-out flex flex-col justify-between ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        } ${
          mobileMenuOpen ? 'left-0' : '-left-full lg:left-0'
        }`}
      >
        {/* Top Section */}
        <div className="p-3 overflow-y-auto flex-1">
          {/* Persona Banner */}
          {!sidebarCollapsed && (
            <div className="mb-3 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  {currentRole} View
                </span>
              </div>
              <button
                onClick={() => setCurrentRole(currentRole === 'student' ? 'recruiter' : currentRole === 'recruiter' ? 'institution' : 'student')}
                className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
              >
                Switch
              </button>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="space-y-1">
            {menuItems.map((item, idx) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;

              return (
                <button
                  key={`${item.id}-${idx}`}
                  onClick={() => handleNavClick(item.id)}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 group text-left ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-md shadow-indigo-500/20'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500 group-hover:text-indigo-500'}`} />
                  
                  {!sidebarCollapsed && (
                    <div className="flex-1 flex items-center justify-between min-w-0">
                      <span className="truncate">{item.label}</span>
                      {item.badge && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider shrink-0 ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : item.badge === 'AI'
                              ? 'bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400'
                              : item.badge === 'Verified'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400'
                              : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* AI Career Assistant Banner Card */}
        {!sidebarCollapsed && (
          <div className="p-3">
            <div className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-cyan-500/10 border border-indigo-500/20 dark:border-indigo-500/30">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-indigo-600 text-white shadow-sm">
                  <Bot className="w-4 h-4" />
                </div>
                <h5 className="text-xs font-bold text-slate-900 dark:text-white">
                  AI Career Coach
                </h5>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                Need advice on learning paths, resume audit, or interview prep?
              </p>
              <button
                onClick={() => setIsAiOpen(true)}
                className="mt-2.5 w-full py-1.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-sm shadow-indigo-600/20"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask Career AI</span>
              </button>
            </div>
          </div>
        )}

        {/* Collapse Toggle Footer */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
          {!sidebarCollapsed && (
            <div className="text-[11px] text-slate-400 font-mono">
              v1.0 • Skill Bridge
            </div>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors mx-auto lg:mx-0"
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>
      </aside>
    </>
  );
};
