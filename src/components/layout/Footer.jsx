import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  Globe,
  Mail,
  ShieldCheck,
  ArrowRight,
  Heart,
  Share2
} from 'lucide-react';

export const Footer = () => {
  const { setCurrentView, addToast } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    addToast({
      title: 'Subscribed to Career Insights! 📬',
      message: `We'll send weekly skill trends and hiring alerts to ${newsletterEmail}.`,
      type: 'success'
    });
    setNewsletterEmail('');
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900/60 transition-colors">
      {/* Top Banner Stats */}
      <div className="border-b border-slate-200 dark:border-slate-800/60 py-8 bg-slate-50/50 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                10,000+
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                Active Students & Learners
              </p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                500+
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                Industry Tech Mentors
              </p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                2,000+
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                Real-World Projects Built
              </p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                300+
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                Verified Hiring Partners
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-400 flex items-center justify-center shadow-md">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                SKILL BRIDGE
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              "Bridge Your Skills to Your Career." <br />
              An AI-powered collaborative ecosystem connecting Students, Mentors, Educational Institutions, and Recruiters to build verified practical experience.
            </p>
            
            {/* Newsletter Form */}
            <form onSubmit={handleSubscribe} className="pt-2">
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 block mb-2">
                Stay updated with AI career insights & internship drops
              </span>
              <div className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-colors flex items-center gap-1 shadow-sm"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

          {/* Col 2: Platform */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setCurrentView('roadmap')} className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  AI Learning Roadmap
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('projects')} className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Project Collaboration
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('assessments')} className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Skill Assessments
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('resume-analyzer')} className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  AI Resume Analyzer
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('portfolio')} className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Verified Portfolio
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Ecosystem */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Ecosystem
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setCurrentView('mentors')} className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Mentorship Network
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('jobs')} className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Internships & Jobs
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('recruiter-dashboard')} className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  For Recruiters
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('institution-dashboard')} className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  For Universities
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('register')} className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Join as Mentor
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Trust & Verification */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Trust & Standards
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Verified Credential Standard</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-indigo-500" />
                <span>SOC2 Type II Certified</span>
              </li>
              <li>
                <a href="#privacy" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#terms" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms of Service</a>
              </li>
              <li>
                <a href="#security" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Security Whitepaper</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© 2026 SKILL BRIDGE Inc. All rights reserved. Built with AI & Passion.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              All AI Models Operational
            </span>
            <div className="flex items-center gap-3 text-slate-400">
              <a href="#" className="hover:text-indigo-600 transition-colors p-1" title="Global Community"><Globe className="w-4 h-4" /></a>
              <a href="#" className="hover:text-indigo-600 transition-colors p-1" title="Share Network"><Share2 className="w-4 h-4" /></a>
              <a href="#" className="hover:text-indigo-600 transition-colors p-1" title="Contact Us"><Mail className="w-4 h-4" /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
