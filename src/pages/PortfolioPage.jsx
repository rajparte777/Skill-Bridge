import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  Award,
  FolderGit2,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Building2,
  Share2,
  Download,
  Star,
  CheckCircle,
  Sparkles,
  Mail,
  GraduationCap,
  Code2
} from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';

export const PortfolioPage = () => {
  const { studentUser, projects, addToast } = useApp();
  const [selectedCert, setSelectedCert] = useState(null);

  const copyPublicLink = () => {
    navigator.clipboard?.writeText?.(window.location.href);
    addToast({
      title: 'Portfolio URL Copied! 🔗',
      message: 'Share this verified link with recruiters or on LinkedIn.',
      type: 'success'
    });
  };

  const certificates = [
    {
      id: 'cert-1',
      title: 'Java Fundamentals & Stream API',
      issuer: 'Skill Bridge Verification Network',
      date: 'August 2026',
      score: '85% (Expert Distinction)',
      badge: 'Expert Master'
    },
    {
      id: 'cert-2',
      title: 'Spring Boot Microservices & Data JPA',
      issuer: 'Verified by Priya Sharma (AWS)',
      date: 'July 2026',
      score: 'Verified Code Review',
      badge: 'Architecture'
    },
    {
      id: 'cert-3',
      title: 'Apex Annual 48-Hour Hackathon',
      issuer: 'Apex Institute of Technology',
      date: 'January 2026',
      score: '1st Place Winner',
      badge: 'Champion'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in duration-300">
      {/* Profile Header Hero */}
      <div className="relative p-6 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        {/* Cover Background Accent */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-r from-indigo-600 via-indigo-700 to-cyan-500 opacity-90"></div>

        <div className="relative pt-12 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <img
              src={studentUser.avatar}
              alt={studentUser.name}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover ring-4 ring-white dark:ring-slate-900 shadow-xl"
            />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                  {studentUser.name}
                </h1>
                <Badge variant="emerald" size="md">
                  Verified Builder ✓
                </Badge>
              </div>

              <p className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                {studentUser.headline}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 pt-0.5">
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  {studentUser.college}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {studentUser.location}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={copyPublicLink}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-1.5"
            >
              <Share2 className="w-4 h-4" />
              <span>Share Portfolio</span>
            </button>
            <button
              onClick={() => addToast({ title: 'Exporting Portfolio', message: 'Downloading PDF copy of verified portfolio...', type: 'info' })}
              className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors"
              title="Download PDF"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bio */}
        <p className="mt-6 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          {studentUser.bio}
        </p>

        {/* Verification Stats Bar */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-100 dark:border-slate-800 text-center">
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
            <div className="text-base sm:text-lg font-black text-indigo-600 dark:text-indigo-400">82%</div>
            <div className="text-[11px] text-slate-400">Portfolio Score</div>
          </div>
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
            <div className="text-base sm:text-lg font-black text-emerald-500">5 Verified</div>
            <div className="text-[11px] text-slate-400">Code Projects</div>
          </div>
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
            <div className="text-base sm:text-lg font-black text-purple-500">8 Passed</div>
            <div className="text-[11px] text-slate-400">Assessments</div>
          </div>
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
            <div className="text-base sm:text-lg font-black text-amber-500">14 Days</div>
            <div className="text-[11px] text-slate-400">Active Streak</div>
          </div>
        </div>
      </div>

      {/* SECTION 1: VERIFIED SKILLS */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Skills & Verification Status
            </h2>
          </div>
          <span className="text-xs text-slate-400">Validated via Proctored Diagnostics & Code PRs</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {studentUser.skills.map((skill, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between"
            >
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {skill.name}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  {skill.category} • {skill.level}% Proficiency
                </div>
              </div>

              {skill.verified ? (
                <Badge variant="emerald" size="sm">
                  Verified ✓
                </Badge>
              ) : skill.level >= 50 ? (
                <Badge variant="primary" size="sm">
                  Intermediate
                </Badge>
              ) : (
                <Badge variant="amber" size="sm">
                  Learning
                </Badge>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: PROJECTS */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Featured Verified Projects
            </h2>
          </div>
          <span className="text-xs text-slate-400">Live Repositories with Mentor Approvals</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.slice(0, 3).map((proj) => (
            <div
              key={proj.id}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="emerald" size="sm">Mentor Verified ✓</Badge>
                  <span className="text-[11px] text-slate-400 font-mono">Sprint 3</span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed line-clamp-2">
                    {proj.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1">
                  {proj.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-[10px] font-semibold border border-slate-200 dark:border-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
                <a
                  href={proj.githubRepo}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 flex items-center gap-1.5"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={proj.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-semibold hover:bg-indigo-100 flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: ACHIEVEMENTS & CERTIFICATES */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Achievements & Certifications
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:border-amber-500/50 transition-all cursor-pointer space-y-2 group"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-500 flex items-center justify-center shadow-sm">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors">
                {cert.title}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{cert.issuer}</p>
              <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                {cert.score}
              </div>
            </div>
          ))}
        </div>

        {/* Mentor Endorsement Quote */}
        <div className="p-4 rounded-2xl bg-purple-50/60 dark:bg-purple-950/30 border border-purple-200/60 dark:border-purple-800/40 flex items-start gap-3">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100"
            alt="Priya Sharma"
            className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-500/40"
          />
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              Priya Sharma • Senior Engineer at AWS
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 italic mt-1 leading-relaxed">
              "Alex demonstrated strong architectural grasp on Spring Boot JPA caching and concurrency. His code is clean, modular, and ready for enterprise teams."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
