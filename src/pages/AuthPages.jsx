import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Sparkles,
  GraduationCap,
  Users,
  Briefcase,
  Building2,
  Mail,
  Lock,
  User,
  ArrowRight,
  CheckCircle,
  Eye,
  EyeOff,
  ChevronLeft
} from 'lucide-react';
import { Badge } from '../components/common/Badge';

export const AuthPages = () => {
  const { currentView, setCurrentView, currentRole, setCurrentRole, addToast } = useApp();

  // Form states
  const [email, setEmail] = useState('alex.johnson@apextech.edu');
  const [password, setPassword] = useState('••••••••••••');
  const [name, setName] = useState('Alex Johnson');
  const [selectedRole, setSelectedRole] = useState(currentRole || 'student');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotStep, setForgotStep] = useState(1); // 1: input email, 2: code entered, 3: success

  const roles = [
    {
      id: 'student',
      title: 'Student / Learner',
      icon: GraduationCap,
      color: 'from-blue-500 to-indigo-600',
      badge: 'Most Popular',
      desc: 'Build real-world projects, verify skills, receive mentorship, and get hired.'
    },
    {
      id: 'mentor',
      title: 'Industry Mentor',
      icon: Users,
      color: 'from-purple-500 to-pink-600',
      badge: 'Give Back',
      desc: 'Guide aspiring engineers, review project PRs, and host 1:1 office hours.'
    },
    {
      id: 'recruiter',
      title: 'Recruiter / Company',
      icon: Briefcase,
      color: 'from-emerald-500 to-teal-600',
      badge: 'Direct Hire',
      desc: 'Discover pre-verified talent with real project portfolios and test scores.'
    },
    {
      id: 'institution',
      title: 'Institution / College',
      icon: Building2,
      color: 'from-cyan-500 to-blue-600',
      badge: 'Analytics',
      desc: 'Track student skill growth, boost placement rates, and benchmark curricula.'
    }
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setCurrentRole(selectedRole);
    if (selectedRole === 'student') setCurrentView('dashboard');
    else if (selectedRole === 'recruiter') setCurrentView('recruiter-dashboard');
    else if (selectedRole === 'institution') setCurrentView('institution-dashboard');
    else setCurrentView('mentors');

    addToast({
      title: `Welcome to Skill Bridge! 👋`,
      message: `Logged in successfully as ${name} (${selectedRole}).`,
      type: 'success'
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setCurrentRole(selectedRole);
    if (selectedRole === 'student') setCurrentView('dashboard');
    else if (selectedRole === 'recruiter') setCurrentView('recruiter-dashboard');
    else if (selectedRole === 'institution') setCurrentView('institution-dashboard');
    else setCurrentView('mentors');

    addToast({
      title: `Account Created Successfully! 🎉`,
      message: `Welcome to Skill Bridge, ${name}! Your AI roadmap is ready.`,
      type: 'success'
    });
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (forgotStep === 1) {
      setForgotStep(2);
      addToast({
        title: 'Verification Code Sent',
        message: `We sent a 6-digit code to ${email}. (Use 123456 for demo)`,
        type: 'info'
      });
    } else if (forgotStep === 2) {
      setForgotStep(3);
      addToast({
        title: 'Password Reset Successful!',
        message: 'You can now log in with your new credentials.',
        type: 'success'
      });
    } else {
      setCurrentView('login');
      setForgotStep(1);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-md w-full mx-auto space-y-8">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <button
            onClick={() => setCurrentView('landing')}
            className="inline-flex items-center gap-2 group"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
          </button>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            {currentView === 'login' && 'Sign in to Skill Bridge'}
            {currentView === 'register' && 'Join the Skill Bridge Ecosystem'}
            {currentView === 'forgot-password' && 'Reset Your Password'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {currentView === 'login' && 'Continue building practical skills and launching your career.'}
            {currentView === 'register' && 'Choose your role to get started with an AI-tailored experience.'}
            {currentView === 'forgot-password' && 'Enter your verified account email to recover access.'}
          </p>
        </div>

        {/* Card Container */}
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
          {/* ================= REGISTER VIEW ================= */}
          {currentView === 'register' && (
            <form onSubmit={handleRegister} className="space-y-5">
              {/* Step 1: Select Role */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wider">
                  1. Select Your Platform Role:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {roles.map((r) => {
                    const Icon = r.icon;
                    const isSelected = selectedRole === r.id;
                    return (
                      <div
                        key={r.id}
                        onClick={() => setSelectedRole(r.id)}
                        className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 flex flex-col justify-between text-left ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50 ring-2 ring-indigo-500/30'
                            : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <div className={`p-2 rounded-xl bg-gradient-to-tr ${r.color} text-white shadow-sm`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            {isSelected ? (
                              <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                            ) : (
                              <span className="text-[10px] text-slate-400 font-medium">{r.badge}</span>
                            )}
                          </div>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                            {r.title}
                          </h4>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-tight line-clamp-2">
                            {r.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Details */}
              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Johnson"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="alex@university.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Create Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Create My {selectedRole.toUpperCase()} Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center text-xs text-slate-500 dark:text-slate-400">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setCurrentView('login')}
                  className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Sign In
                </button>
              </div>
            </form>
          )}

          {/* ================= LOGIN VIEW ================= */}
          {currentView === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Fast Role Choice */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Sign In As:
                </label>
                <div className="grid grid-cols-4 gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                  {roles.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setSelectedRole(r.id)}
                      className={`py-1.5 text-[11px] font-bold rounded-lg capitalize transition-all ${
                        selectedRole === r.id
                          ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                          : 'text-slate-500 dark:text-slate-400 hover:text-slate-800'
                      }`}
                    >
                      {r.id}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setCurrentView('forgot-password')}
                    className="text-[11px] text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Sign In to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="pt-2 text-center text-xs text-slate-500 dark:text-slate-400">
                Don't have an account yet?{' '}
                <button
                  type="button"
                  onClick={() => setCurrentView('register')}
                  className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Create Account
                </button>
              </div>
            </form>
          )}

          {/* ================= FORGOT PASSWORD VIEW ================= */}
          {currentView === 'forgot-password' && (
            <form onSubmit={handleForgotSubmit} className="space-y-4">
              {forgotStep === 1 && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Account Email
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs"
                  >
                    Send Recovery Code
                  </button>
                </>
              )}

              {forgotStep === 2 && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Enter 6-Digit OTP Code
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      defaultValue="123456"
                      className="w-full text-center tracking-widest text-lg font-mono py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      New Password
                    </label>
                    <input
                      type="password"
                      defaultValue="NewPass@2026"
                      className="w-full px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                  >
                    Confirm & Update Password
                  </button>
                </>
              )}

              {forgotStep === 3 && (
                <div className="text-center space-y-3 py-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-500 flex items-center justify-center mx-auto">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Password Reset Complete!
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Your password has been securely updated. You can now log into your dashboard.
                  </p>
                  <button
                    type="button"
                    onClick={() => setCurrentView('login')}
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs"
                  >
                    Return to Login
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => setCurrentView('login')}
                className="w-full text-center text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 flex items-center justify-center gap-1 pt-2"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Back to Sign In
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
