import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Briefcase,
  Users,
  Search,
  CheckCircle2,
  Award,
  Sparkles,
  Filter,
  ArrowRight,
  ShieldCheck,
  FolderGit2,
  Mail,
  UserCheck,
  Star,
  ExternalLink,
  Plus
} from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';

export const RecruiterDashboard = () => {
  const { recruiterCandidates, addToast, setCurrentView } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [skillFilter, setSkillFilter] = useState('All');
  const [minAssessmentScore, setMinAssessmentScore] = useState(0);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [shortlistedIds, setShortlistedIds] = useState(['cand-1']);

  const filteredCandidates = recruiterCandidates.filter(cand => {
    const matchesSearch = cand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cand.college.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cand.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesSkill = skillFilter === 'All' || cand.skills.some(s => s.toLowerCase() === skillFilter.toLowerCase());
    const matchesScore = cand.assessmentScore >= minAssessmentScore;
    return matchesSearch && matchesSkill && matchesScore;
  });

  const handleShortlist = (candId) => {
    if (shortlistedIds.includes(candId)) {
      setShortlistedIds(prev => prev.filter(id => id !== candId));
      addToast({ title: 'Candidate Removed', message: 'Candidate removed from active interview shortlist.', type: 'info' });
    } else {
      setShortlistedIds(prev => [...prev, candId]);
      addToast({
        title: 'Candidate Shortlisted! 🎉',
        message: 'Interview invitation sent to candidate on Skill Bridge.',
        type: 'success'
      });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white border border-emerald-800/40 shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="emerald" size="sm">
              <ShieldCheck className="w-3.5 h-3.5" /> Verified Talent Pool
            </Badge>
            <span className="text-xs text-slate-300">TechNova Talent Acquisition Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Recruiter Candidate Discovery
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Source pre-vetted students with verified technical assessments, mentor-approved code repositories, and AI match heuristics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              addToast({ title: 'Post Job', message: 'Redirected to Job Creator pipeline.', type: 'info' });
              setCurrentView('jobs');
            }}
            className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Post New Opportunity</span>
          </button>
        </div>
      </div>

      {/* Recruiter Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-400 font-medium">Candidate Pool</span>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">10,000+</div>
          <span className="text-[11px] text-emerald-500 font-semibold">+140 this week</span>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-400 font-medium">Verified Builders</span>
          <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-1">3,420</div>
          <span className="text-[11px] text-slate-400">Score &gt; 80%</span>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-400 font-medium">Shortlisted</span>
          <div className="text-2xl font-black text-emerald-500 mt-1">{shortlistedIds.length}</div>
          <span className="text-[11px] text-emerald-500 font-semibold">Active Pipeline</span>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-400 font-medium">Interview Conversion</span>
          <div className="text-2xl font-black text-teal-500 mt-1">74%</div>
          <span className="text-[11px] text-slate-400">3x industry avg</span>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search candidates by name, college (Apex Tech, UC Berkeley), skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Skill:</span>
          <select
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none"
          >
            <option value="All">All Skills</option>
            <option value="Java">Java</option>
            <option value="Spring Boot">Spring Boot</option>
            <option value="React">React</option>
            <option value="Python">Python</option>
            <option value="AWS">AWS</option>
            <option value="Docker">Docker</option>
          </select>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Min Assessment:</span>
          <select
            value={minAssessmentScore}
            onChange={(e) => setMinAssessmentScore(Number(e.target.value))}
            className="px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none"
          >
            <option value="0">Any Score</option>
            <option value="80">&gt; 80% (Proficient)</option>
            <option value="90">&gt; 90% (Top 5% Cohort)</option>
          </select>
        </div>
      </div>

      {/* Candidates List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCandidates.map((cand) => {
          const isShortlisted = shortlistedIds.includes(cand.id);

          return (
            <div
              key={cand.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-emerald-500/50 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={cand.avatar}
                      alt={cand.name}
                      className="w-12 h-12 rounded-2xl object-cover ring-2 ring-emerald-500/40"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {cand.name}
                        </h3>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[140px]">
                        {cand.college}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-xs font-black text-emerald-500 flex items-center justify-end gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{cand.aiMatchScore}% Match</span>
                    </div>
                    <span className="text-[10px] text-slate-400">for Software Intern</span>
                  </div>
                </div>

                {/* Badge */}
                <div className="flex items-center justify-between">
                  <Badge variant="emerald" size="sm">
                    {cand.verifiedBadge}
                  </Badge>
                  <span className="text-[11px] text-slate-400">
                    {cand.location}
                  </span>
                </div>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1">
                  {cand.skills.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-semibold border border-slate-200 dark:border-slate-700"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Score & Project Metrics */}
                <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-xs">
                  <div>
                    <span className="text-slate-400 text-[10px]">Assessment Score</span>
                    <div className="font-bold text-slate-900 dark:text-white">{cand.assessmentScore}%</div>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px]">Completed Projects</span>
                    <div className="font-bold text-slate-900 dark:text-white">{cand.projectsCompleted} Repositories</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                <button
                  onClick={() => setSelectedCandidate(cand)}
                  className="flex-1 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors"
                >
                  View Profile
                </button>
                <button
                  onClick={() => handleShortlist(cand.id)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-1 ${
                    isShortlisted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  {isShortlisted ? (
                    <>
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Shortlisted ✓</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Shortlist</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Candidate Profile Modal */}
      {selectedCandidate && (
        <Modal
          isOpen={!!selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
          title={`Candidate Profile: ${selectedCandidate.name}`}
          subtitle={`${selectedCandidate.role} • ${selectedCandidate.college}`}
          maxWidth="max-w-2xl"
        >
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <img
                src={selectedCandidate.avatar}
                alt={selectedCandidate.name}
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-emerald-500/40"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{selectedCandidate.name}</h3>
                  <Badge variant="emerald" size="sm">{selectedCandidate.aiMatchScore}% AI Match</Badge>
                </div>
                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{selectedCandidate.role}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{selectedCandidate.college} • {selectedCandidate.location}</p>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Verified Technical Skills</h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedCandidate.skills.map((s, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 text-xs font-semibold border border-emerald-200 dark:border-emerald-800">
                    ✓ {s} (Verified)
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/40 space-y-2 text-xs">
              <span className="font-bold text-indigo-900 dark:text-indigo-300">Top Rated Project: {selectedCandidate.topProject}</span>
              <p className="text-slate-600 dark:text-slate-400">
                Mentor-verified pull requests with 85%+ automated test coverage and clear OpenAPI REST architecture.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
              <button
                onClick={() => setSelectedCandidate(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleShortlist(selectedCandidate.id);
                  setSelectedCandidate(null);
                }}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md"
              >
                {shortlistedIds.includes(selectedCandidate.id) ? 'Remove Shortlist' : 'Invite to Interview →'}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
