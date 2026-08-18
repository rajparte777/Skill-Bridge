import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Bell,
  CheckCircle2,
  FolderGit2,
  Users,
  Briefcase,
  Award,
  Sparkles,
  ArrowRight,
  Trash2
} from 'lucide-react';
import { Badge } from '../components/common/Badge';

export const NotificationsPage = () => {
  const {
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    setCurrentView,
    addToast
  } = useApp();

  const [activeFilter, setActiveFilter] = useState('All');

  const filteredNotifications = notifications.filter(n => {
    if (activeFilter === 'Unread') return !n.read;
    if (activeFilter === 'Project') return n.type === 'project';
    if (activeFilter === 'Mentor') return n.type === 'mentor';
    if (activeFilter === 'Job') return n.type === 'job' || n.type === 'recruiter';
    return true;
  });

  const getIcon = (type) => {
    switch (type) {
      case 'project':
        return <FolderGit2 className="w-5 h-5 text-indigo-500" />;
      case 'recruiter':
      case 'job':
        return <Briefcase className="w-5 h-5 text-emerald-500" />;
      case 'mentor':
        return <Users className="w-5 h-5 text-purple-500" />;
      case 'assessment':
        return <Award className="w-5 h-5 text-amber-500" />;
      default:
        return <Bell className="w-5 h-5 text-cyan-500" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              Notifications & Activity Feed
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Stay updated on project invites, recruiter shortlists, and mentorship calls.
            </p>
          </div>
        </div>

        <button
          onClick={markAllNotificationsAsRead}
          className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors"
        >
          Mark All as Read
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['All', 'Unread', 'Project', 'Mentor', 'Job'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeFilter === tab
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-3">
        {filteredNotifications.map((notif) => (
          <div
            key={notif.id}
            onClick={() => markNotificationAsRead(notif.id)}
            className={`p-5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer ${
              notif.read
                ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                : 'bg-indigo-50/60 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800 shadow-sm'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 shrink-0 mt-0.5">
                {getIcon(notif.type)}
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {notif.title}
                  </h4>
                  {!notif.read && (
                    <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></span>
                  )}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  {notif.message}
                </p>
                <div className="text-[11px] text-slate-400 font-medium pt-1">
                  {notif.time}
                </div>
              </div>
            </div>

            {notif.actionText && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  markNotificationAsRead(notif.id);
                  if (notif.targetTab) setCurrentView(notif.targetTab);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition-colors shrink-0 flex items-center gap-1.5"
              >
                <span>{notif.actionText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
