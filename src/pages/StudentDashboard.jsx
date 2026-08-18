import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Sparkles,
  Award,
  FolderGit2,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  Cpu,
  Compass,
  AlertTriangle,
  Play,
  Calendar,
  ExternalLink,
  Code2,
  Zap
} from 'lucide-react';
import { Badge } from '../components/common/Badge';

export const StudentDashboard = () => {
  const {
    studentUser,
    setCurrentView,
    projects,
    setSelectedProjectId,
    bookedSessions,
    startAssessment,
    setIsAiOpen
  } = useApp();

  const statCards = [
    {
      title: 'Skills Completed',
      value: studentUser.stats.skillsCompleted,
      unit: 'Mastered',
      icon: Award,
      change: '+2 this month',
      color: 'from-blue-500 to-indigo-600',
      action: () => setCurrentView('skills')
    },
    {
      title: 'Projects Completed',
      value: studentUser.stats.projectsCompleted,
      unit: 'Repositories',
      icon: FolderGit2,
      change: '1 Active Sprint',
      color: 'from-indigo-500 to-purple-600',
      action: () => setCurrentView('projects')
    },
    {
      title: 'Assessments Passed',
      value: studentUser.stats.assessmentsPassed,
      unit: 'Verified',
      icon: CheckCircle2,
      change: '85% Avg Score',
      color: 'from-emerald-500 to-teal-600',
      action: () => setCurrentView('assessments')
    },
    {
      title: 'Portfolio Score',
      value: `${studentUser.stats.portfolioScore}%`,
      unit: 'Verified Level',
      icon: ShieldCheck,
      change: 'Top 5% Cohort',
      color: 'from-cyan-500 to-blue-600',
      action: () => setCurrentView('portfolio')
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white border border-indigo-700/40 shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-cyan-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Learning Mode Active</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Welcome back, {studentUser.name.split(' ')[0]}! 👋
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Continue building your skills and growing your career. Your AI roadmap is tailored for <span className="text-cyan-300 font-semibold">TechNova</span> Software Engineer Intern requirements.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setCurrentView('roadmap')}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-bold text-xs shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <Compass className="w-4 h-4 text-slate-950" />
              <span>Resume AI Roadmap</span>
            </button>
            <button
              onClick={() => setIsAiOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white font-semibold text-xs transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-cyan-300" />
              <span>Ask Career AI</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              onClick={stat.action}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-indigo-500/50 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {stat.title}
                </span>
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${stat.color} text-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-4">
                <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                  {stat.value}
                </div>
                <div className="flex items-center justify-between text-xs mt-1">
                  <span className="text-slate-400 font-medium">{stat.unit}</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{stat.change}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid: AI Skill Gap Analysis + AI Next Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Col (7 cols): AI Skill Gap Analysis */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    AI Skill Gap Analysis
                  </h3>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Targeted benchmark: <span className="font-semibold text-indigo-600 dark:text-indigo-400">Full-Stack Java Cloud Engineer</span>
                </p>
              </div>
              <Badge variant="amber" size="sm">
                3 Key Gaps to Bridge
              </Badge>
            </div>

            {/* Current vs Skills to Improve summary chips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-800/40">
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 block mb-2">
                  ✓ Current Skills (Proficient / Mastered)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {['Java (90%)', 'Spring Boot (75%)', 'HTML / CSS (85%)', 'JavaScript (70%)'].map((s, i) => (
                    <span key={i} className="text-[11px] px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 font-semibold border border-emerald-200 dark:border-emerald-800 shadow-2xs">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-800/40">
                <span className="text-xs font-bold text-amber-800 dark:text-amber-300 block mb-2">
                  ⚠️ Skills to Improve (Skill Gaps)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {['React (50%)', 'Docker (30%)', 'AWS (20%)', 'Microservices (25%)'].map((s, i) => (
                    <span key={i} className="text-[11px] px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-400 font-semibold border border-amber-200 dark:border-amber-800 shadow-2xs">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Progress Bars Breakdown */}
            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Live Competency Level Breakdown:
              </h4>

              {studentUser.skills.slice(0, 6).map((skill, idx) => {
                let barColor = 'bg-emerald-500';
                if (skill.level < 40) barColor = 'bg-rose-500';
                else if (skill.level < 70) barColor = 'bg-amber-500';

                return (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {skill.name}
                        </span>
                        {skill.verified ? (
                          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                            (Verified ✓)
                          </span>
                        ) : (
                          <span className="text-[10px] text-amber-500 font-medium">
                            ({skill.status})
                          </span>
                        )}
                      </div>
                      <span className="font-bold text-slate-700 dark:text-slate-300">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex items-center justify-between">
              <button
                onClick={() => setCurrentView('skills')}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
              >
                <span>View Full Skill Breakdown (9 Skills)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => startAssessment('asmt-1')}
                className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-semibold hover:bg-indigo-100 transition-colors"
              >
                Retake Assessment
              </button>
            </div>
          </div>
        </div>

        {/* Right Col (5 cols): AI Recommended Next Steps */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-500" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Recommended Next Steps
                </h3>
              </div>
              <span className="text-[11px] text-slate-400">AI Priority Queue</span>
            </div>

            <div className="space-y-3">
              {studentUser.recommendedNextSteps.map((rec, idx) => (
                <div
                  key={rec.id}
                  onClick={() => {
                    if (rec.actionType === 'roadmap') setCurrentView('roadmap');
                    else if (rec.actionType === 'project') setCurrentView('projects');
                    else if (rec.actionType === 'assessment') startAssessment(rec.target);
                  }}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 hover:border-indigo-500/60 dark:hover:border-indigo-500/60 transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-[10px] font-extrabold flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {rec.title}
                        </h4>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 pl-6">
                        {rec.category} • Est. {rec.estimatedTime}
                      </p>
                    </div>

                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 shrink-0">
                      {rec.impact}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setCurrentView('roadmap')}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20"
            >
              <span>Generate Customized AI Path</span>
              <Compass className="w-4 h-4" />
            </button>
          </div>

          {/* Active Collaborative Project Mini Card */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white border border-indigo-800/40 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-cyan-300 flex items-center gap-1.5">
                <FolderGit2 className="w-4 h-4" /> Active Project Sprint
              </span>
              <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full font-mono">70% Ready</span>
            </div>

            <div>
              <h4 className="text-sm font-bold">E-Commerce Microservices Platform</h4>
              <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                Your role: Implement JWT Auth & Docker compose multi-service networking.
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <div className="text-[11px] text-slate-400">
                Mentor: <span className="text-purple-300 font-semibold">Priya Sharma (AWS)</span>
              </div>
              <button
                onClick={() => {
                  setSelectedProjectId('proj-1');
                  setCurrentView('projects');
                }}
                className="text-xs font-bold text-cyan-300 hover:underline flex items-center gap-1"
              >
                <span>Open Project Board</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
