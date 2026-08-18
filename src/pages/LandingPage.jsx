import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Compass,
  FolderGit2,
  Users,
  CheckCircle,
  FileText,
  ShieldCheck,
  Briefcase,
  Star,
  Layers,
  GraduationCap,
  Building2,
  ChevronRight,
  Code2,
  TrendingUp,
  Award,
  Zap,
  Play
} from 'lucide-react';
import { Badge } from '../components/common/Badge';

export const LandingPage = () => {
  const { setCurrentView, setCurrentRole, addToast } = useApp();
  const [activeTab, setActiveTab] = useState('student');

  const features = [
    {
      icon: Cpu,
      title: '1. AI Skill Analysis',
      desc: 'Analyze user skills and identify skill gaps automatically against live industry benchmarks.',
      color: 'from-blue-500 to-indigo-600',
      badge: 'AI Powered',
      tab: 'skills'
    },
    {
      icon: Compass,
      title: '2. Personalized Learning Roadmap',
      desc: 'AI-generated step-by-step learning paths based on targeted career goals and real-world tech stacks.',
      color: 'from-indigo-500 to-purple-600',
      badge: 'Dynamic Paths',
      tab: 'roadmap'
    },
    {
      icon: FolderGit2,
      title: '3. Real-World Projects',
      desc: 'Collaborate with peers and mentors on production-grade microservices, AI pipelines, and web applications.',
      color: 'from-purple-500 to-pink-600',
      badge: 'Hands-on',
      tab: 'projects'
    },
    {
      icon: Users,
      title: '4. Expert Mentorship',
      desc: 'Connect with senior software engineers from AWS, Google, Netflix, and CloudScale for 1:1 guidance.',
      color: 'from-pink-500 to-rose-600',
      badge: '1:1 Guidance',
      tab: 'mentors'
    },
    {
      icon: CheckCircle2,
      title: '5. Skill Assessments',
      desc: 'Test and verify technical and professional skills with timed interactive diagnostics and certificates.',
      color: 'from-amber-500 to-orange-600',
      badge: 'Verified Proof',
      tab: 'assessments'
    },
    {
      icon: FileText,
      title: '6. AI Resume Analyzer',
      desc: 'Scan your resume for ATS compatibility, receive keyword suggestions, and download optimized bullet points.',
      color: 'from-emerald-500 to-teal-600',
      badge: 'ATS Scanner',
      tab: 'resume-analyzer'
    },
    {
      icon: ShieldCheck,
      title: '7. Verified Portfolio',
      desc: 'Showcase verified code, mentor code reviews, assessment badges, and production project demos.',
      color: 'from-teal-500 to-cyan-600',
      badge: 'Verified Creds',
      tab: 'portfolio'
    },
    {
      icon: Briefcase,
      title: '8. Career Opportunities',
      desc: 'Discover tailored internships and junior developer roles with calculated AI match scores.',
      color: 'from-cyan-500 to-blue-600',
      badge: 'Hiring Fast',
      tab: 'jobs'
    }
  ];

  const steps = [
    { num: '01', title: 'Create Profile', desc: 'Sign up as a student, mentor, college, or recruiter with your target tech interests.' },
    { num: '02', title: 'Analyze Skills', desc: 'Let our AI inspect your current technical stack and highlight key missing competencies.' },
    { num: '03', title: 'Get AI Roadmap', desc: 'Receive a personalized, node-based curriculum tailored to your dream software role.' },
    { num: '04', title: 'Learn & Build Projects', desc: 'Join multi-member collaborative agile teams to build production-grade repositories.' },
    { num: '05', title: 'Get Verified', desc: 'Pass proctored skill assessments and receive mentor code review validation badges.' },
    { num: '06', title: 'Connect with Recruiters', desc: 'Get shortlisted by top tech companies looking for verified, real-world builders.' }
  ];

  const testimonials = [
    {
      quote: "Unlike LinkedIn where everyone just lists keywords, Skill Bridge helped me build an actual microservices project with a mentor from AWS. TechNova hired me within 2 weeks of reviewing my verified portfolio!",
      author: "Alex Johnson",
      role: "Backend Intern @ TechNova",
      school: "Apex Institute of Tech",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      rating: 5
    },
    {
      quote: "As an engineering mentor, Skill Bridge makes it effortless to guide motivated students. The structured project sprints and GitHub integrations make code reviews super productive.",
      author: "Priya Sharma",
      role: "Senior Engineer @ AWS",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
      rating: 5
    },
    {
      quote: "We reduced our technical screening time by 70%. Candidate verified skill scores and real project PRs give us 10x more signal than standard resume bullet points.",
      author: "Sarah Jenkins",
      role: "Lead Tech Recruiter @ ByteWave Labs",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-200 dark:border-slate-800/80">
        {/* Background Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-500/20 via-purple-500/20 to-cyan-400/20 blur-3xl rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            {/* Top Tagline Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800/60 shadow-sm animate-in fade-in">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 animate-pulse" />
              <span className="text-xs sm:text-sm font-bold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                "Bridge Your Skills to Your Career."
              </span>
              <span className="text-xs bg-indigo-600 text-white px-2 py-0.5 rounded-full font-semibold">
                AI Powered 2.0
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Stop Just Networking. <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-400 bg-clip-text text-transparent">
                Build Verified Experience
              </span>{' '}
              That Hires.
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
              An AI-powered platform that connects <span className="font-semibold text-indigo-600 dark:text-indigo-400">Students</span>, <span className="font-semibold text-purple-600 dark:text-purple-400">Mentors</span>, <span className="font-semibold text-cyan-600 dark:text-cyan-400">Institutions</span>, and <span className="font-semibold text-emerald-600 dark:text-emerald-400">Recruiters</span> to help learners build real-world skills, collaborate on projects, receive expert guidance, and discover career opportunities.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => {
                  setCurrentRole('student');
                  setCurrentView('register');
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white font-bold text-sm sm:text-base shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => {
                  setCurrentRole('student');
                  setCurrentView('projects');
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-sm sm:text-base shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <FolderGit2 className="w-4 h-4 text-indigo-500" />
                <span>Explore Projects</span>
              </button>
            </div>

            {/* Quick Fast Demo Logins */}
            <div className="pt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>⚡ Fast Demo Roles:</span>
              <button
                onClick={() => {
                  setCurrentRole('student');
                  setCurrentView('dashboard');
                }}
                className="font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Student Demo
              </button>
              <span>•</span>
              <button
                onClick={() => {
                  setCurrentRole('recruiter');
                  setCurrentView('recruiter-dashboard');
                }}
                className="font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                Recruiter Demo
              </button>
              <span>•</span>
              <button
                onClick={() => {
                  setCurrentRole('institution');
                  setCurrentView('institution-dashboard');
                }}
                className="font-medium text-cyan-600 dark:text-cyan-400 hover:underline"
              >
                College Demo
              </button>
              <span>•</span>
              <button
                onClick={() => {
                  setCurrentRole('mentor');
                  setCurrentView('mentors');
                }}
                className="font-medium text-purple-600 dark:text-purple-400 hover:underline"
              >
                Mentor Demo
              </button>
            </div>
          </div>

          {/* Interactive Hero Illustration & Live Dashboard Mockup */}
          <div className="mt-14 relative max-w-5xl mx-auto">
            <div className="relative rounded-3xl p-3 sm:p-5 bg-gradient-to-b from-indigo-500/20 via-purple-500/10 to-transparent border border-slate-200/80 dark:border-slate-800 shadow-2xl backdrop-blur-xl">
              <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 text-slate-100 p-6 sm:p-8">
                {/* Visual Header */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-400 font-bold">
                      AJ
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-white text-base sm:text-lg">Alex Johnson</h4>
                        <Badge variant="emerald" size="sm">Verified Builder ✓</Badge>
                      </div>
                      <p className="text-xs text-slate-400">Computer Engineering • Apex Institute of Technology</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-4 bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/60">
                    <div className="text-center px-3 border-r border-slate-700">
                      <div className="text-xs text-slate-400">Portfolio Score</div>
                      <div className="text-base font-extrabold text-emerald-400">82%</div>
                    </div>
                    <div className="text-center px-3 border-r border-slate-700">
                      <div className="text-xs text-slate-400">AI Job Match</div>
                      <div className="text-base font-extrabold text-cyan-400">87%</div>
                    </div>
                    <div className="text-center px-3">
                      <div className="text-xs text-slate-400">Active Mentor</div>
                      <div className="text-xs font-semibold text-purple-300">Priya (AWS)</div>
                    </div>
                  </div>
                </div>

                {/* 3 Pillars in Hero Visual */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
                  {/* Pillar 1: Skills & AI Gap */}
                  <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                        <Cpu className="w-4 h-4 text-indigo-400" /> AI Skill Gap Analysis
                      </span>
                      <span className="text-[10px] text-amber-400 font-semibold">2 Gaps Identified</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-slate-300">Java & Spring Boot</span>
                          <span className="text-emerald-400 font-bold">90% Verified</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: '90%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-slate-300">Docker Containers</span>
                          <span className="text-amber-400 font-bold">30% (Next Goal)</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-500 rounded-full" style={{ width: '30%' }}></div>
                        </div>
                      </div>
                    </div>
                    <div className="p-2 rounded-lg bg-indigo-950/40 border border-indigo-800/40 text-[11px] text-indigo-300">
                      💡 AI: Master Docker to reach 94% match for TechNova!
                    </div>
                  </div>

                  {/* Pillar 2: Active Collaborative Project */}
                  <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                        <FolderGit2 className="w-4 h-4 text-cyan-400" /> Active Team Project
                      </span>
                      <span className="text-[10px] text-cyan-300 font-semibold">4/6 Members</span>
                    </div>
                    <h5 className="text-xs font-bold text-white">E-Commerce Microservices</h5>
                    <p className="text-[11px] text-slate-400 line-clamp-2">
                      Spring Boot, React, Kafka, Docker & MySQL architecture.
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex -space-x-2">
                        <img className="w-6 h-6 rounded-full border border-slate-800" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50" alt="Alex" />
                        <img className="w-6 h-6 rounded-full border border-slate-800" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50" alt="Liam" />
                        <img className="w-6 h-6 rounded-full border border-slate-800" src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=50" alt="Maya" />
                      </div>
                      <span className="text-[11px] text-emerald-400 font-semibold">Sprint 3 (70%)</span>
                    </div>
                  </div>

                  {/* Pillar 3: Recruiter Match & Verification */}
                  <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                        <Briefcase className="w-4 h-4 text-emerald-400" /> Recruiter Pipeline
                      </span>
                      <Badge variant="primary" size="sm">TechNova</Badge>
                    </div>
                    <h5 className="text-xs font-bold text-white">Software Engineer Intern</h5>
                    <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
                      <CheckCircle className="w-3.5 h-3.5" /> 87% Match Score
                    </div>
                    <button
                      onClick={() => {
                        setCurrentRole('student');
                        setCurrentView('jobs');
                      }}
                      className="w-full py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold transition-colors"
                    >
                      View 1-Click Application
                    </button>
                  </div>
                </div>
              </div>

              {/* Floating Hero Badges */}
              <div className="hidden lg:flex absolute -top-4 -left-6 px-4 py-2.5 rounded-2xl bg-slate-900/90 text-white border border-indigo-500/40 shadow-xl backdrop-blur-md items-center gap-2 animate-float">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <div className="text-left">
                  <div className="text-xs font-bold">Verified Code Repositories</div>
                  <div className="text-[10px] text-slate-400">Mentor Reviewed & Approved</div>
                </div>
              </div>

              <div className="hidden lg:flex absolute -bottom-4 -right-6 px-4 py-2.5 rounded-2xl bg-slate-900/90 text-white border border-cyan-500/40 shadow-xl backdrop-blur-md items-center gap-2 animate-float" style={{ animationDelay: '2s' }}>
                <Zap className="w-5 h-5 text-amber-400" />
                <div className="text-left">
                  <div className="text-xs font-bold">AI Skill Gap Diagnostics</div>
                  <div className="text-[10px] text-slate-400">Real-time learning roadmaps</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Feature Pillars Section */}
      <section className="py-20 bg-white dark:bg-slate-900/50 transition-colors border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <Badge variant="primary">Comprehensive Ecosystem</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Everything You Need to Bridge the Experience Gap
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Unlike static resume boards, Skill Bridge provides an integrated, AI-guided ecosystem designed from the ground up for real practical development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  onClick={() => {
                    setCurrentRole('student');
                    setCurrentView(feat.tab);
                  }}
                  className="group relative p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${feat.color} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <Badge variant="primary" size="sm">{feat.badge}</Badge>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                    <span>Try Feature</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* "How It Works" 6-Step Journey */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <Badge variant="emerald">Step-by-Step Flow</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              How Skill Bridge Works
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              A proven 6-step lifecycle that turns university students into verified, job-ready engineers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((st, idx) => (
              <div
                key={idx}
                className="relative p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                    {st.num}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-xs">
                    ✓
                  </div>
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {st.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-slate-900/50 transition-colors border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <Badge variant="amber">Community Trust</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Loved by Students, Mentors & Recruiters
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 italic leading-relaxed mb-6">
                    "{t.quote}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/40"
                  />
                  <div>
                    <h5 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {t.author}
                    </h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 via-indigo-700 to-cyan-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Bridge Your Skills to Your Career?
          </h2>
          <p className="text-sm sm:text-base text-indigo-100 max-w-xl mx-auto">
            Join over 10,000 students and top tech mentors building real software, mastering in-demand skills, and getting hired today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => {
                setCurrentRole('student');
                setCurrentView('register');
              }}
              className="px-8 py-3.5 rounded-2xl bg-white text-indigo-700 font-extrabold text-sm shadow-xl hover:bg-indigo-50 hover:scale-105 active:scale-95 transition-all"
            >
              Get Started as Student
            </button>
            <button
              onClick={() => {
                setCurrentRole('recruiter');
                setCurrentView('recruiter-dashboard');
              }}
              className="px-8 py-3.5 rounded-2xl bg-indigo-900/60 hover:bg-indigo-900 border border-white/30 text-white font-bold text-sm transition-all"
            >
              Hire Verified Talent
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
