import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Briefcase,
  Search,
  MapPin,
  Building2,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Send,
  Filter,
  DollarSign,
  Share2,
  CheckCircle,
  ExternalLink
} from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';

export const JobsPage = () => {
  const { jobs, appliedJobIds, applyToJob, studentUser, addToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedJobModal, setSelectedJobModal] = useState(null);
  const [coverNote, setCoverNote] = useState('I am excited to apply for this role! I have built several verified Spring Boot and distributed backend projects on Skill Bridge.');

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'All' || job.type.includes(selectedType);
    const matchesLoc = selectedLocation === 'All' || job.location.includes(selectedLocation);
    return matchesSearch && matchesType && matchesLoc;
  });

  const handleConfirmApply = (jobId) => {
    applyToJob(jobId);
    setSelectedJobModal(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white border border-blue-800/40 shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="cyan" size="sm">
              <Sparkles className="w-3.5 h-3.5" /> AI Career Match Engine
            </Badge>
            <span className="text-xs text-slate-300">300+ Verified Hiring Partners</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Internships & Career Opportunities
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Discover roles with calculated match scores based on your verified projects, assessment diagnostic badges, and skill roadmap progression.
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-blue-900/60 border border-blue-500/40 text-xs shrink-0">
          <div className="text-cyan-300 font-bold">Top Matched Role</div>
          <div className="font-extrabold text-white text-sm">TechNova Solutions (87%)</div>
          <div className="text-[11px] text-slate-300">Software Engineer Intern</div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search jobs by title, company, skill (e.g. Java, React, AI)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Type:</span>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none"
          >
            <option value="All">All Types</option>
            <option value="Internship">Internship</option>
            <option value="Full-time">Full-time</option>
          </select>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Location:</span>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none"
          >
            <option value="All">All Locations</option>
            <option value="Mumbai">Mumbai</option>
            <option value="San Francisco">San Francisco</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Austin">Austin</option>
            <option value="Remote">Remote</option>
          </select>
        </div>
      </div>

      {/* Job Cards List */}
      <div className="space-y-4">
        {filteredJobs.map((job) => {
          const isApplied = appliedJobIds.includes(job.id);

          return (
            <div
              key={job.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-indigo-500/50 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6 group"
            >
              {/* Left Details */}
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={job.aiMatchScore >= 80 ? 'emerald' : job.aiMatchScore >= 70 ? 'primary' : 'amber'} size="sm">
                    <Sparkles className="w-3 h-3" /> {job.aiMatchScore}% AI Match
                  </Badge>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-semibold">
                    {job.type}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Posted {job.postedDate} • {job.applicantsCount} Applicants
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
                    <span className="font-bold text-slate-900 dark:text-slate-200">{job.company}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {job.location}</span>
                    <span>•</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">{job.salary}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2 max-w-3xl">
                  {job.description}
                </p>

                {/* Skill Match Indicator */}
                <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-slate-400 font-medium">Matched Skills:</span>
                  {job.matchedSkills.map((s, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 font-semibold text-[11px] border border-emerald-200 dark:border-emerald-800">
                      ✓ {s}
                    </span>
                  ))}

                  {job.recommendedSkills && job.recommendedSkills.length > 0 && (
                    <>
                      <span className="text-slate-400 font-medium ml-2">Recommended:</span>
                      {job.recommendedSkills.map((s, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 font-semibold text-[11px] border border-amber-200 dark:border-amber-800">
                          ⚠ {s}
                        </span>
                      ))}
                    </>
                  )}
                </div>
              </div>

              {/* Right Action Buttons */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 lg:w-48 shrink-0">
                <button
                  onClick={() => setSelectedJobModal(job)}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-xs font-bold transition-colors"
                >
                  View Details
                </button>

                <button
                  onClick={() => {
                    if (isApplied) {
                      addToast({ title: 'Already Applied', message: 'Your application is under review by TechNova HR.', type: 'info' });
                    } else {
                      setSelectedJobModal(job);
                    }
                  }}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5 ${
                    isApplied
                      ? 'bg-emerald-600 text-white cursor-default'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  {isApplied ? (
                    <>
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Applied (In Review)</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>1-Click Apply Now</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Job Details & Apply Modal */}
      {selectedJobModal && (
        <Modal
          isOpen={!!selectedJobModal}
          onClose={() => setSelectedJobModal(null)}
          title={selectedJobModal.title}
          subtitle={`${selectedJobModal.company} • ${selectedJobModal.location}`}
          maxWidth="max-w-2xl"
        >
          <div className="space-y-6">
            {/* AI Match Overview */}
            <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-900 dark:text-indigo-300">
                  AI Fit Score: {selectedJobModal.aiMatchScore}% Match for Alex Johnson
                </span>
                <Badge variant="primary" size="sm">Top Match</Badge>
              </div>
              <p className="text-xs text-indigo-800 dark:text-indigo-300 leading-relaxed">
                Your verified Spring Boot and Java project experience matches 87% of TechNova's hiring requirements.
              </p>
            </div>

            {/* Description */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Role Description</h4>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedJobModal.description}
              </p>
            </div>

            {/* Key Responsibilities */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Key Responsibilities</h4>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {selectedJobModal.responsibilities?.map((resp, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-indigo-500 font-bold">•</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Application Note */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Attach Short Note & Portfolio</h4>
              <textarea
                rows={3}
                value={coverNote}
                onChange={(e) => setCoverNote(e.target.value)}
                className="w-full p-3 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
              />
              <p className="text-[10px] text-slate-400 mt-1">
                ✓ Includes Alex Johnson's Verified Portfolio (82% Score, 5 Projects, Java Cert).
              </p>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
              <button
                onClick={() => setSelectedJobModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100"
              >
                Close
              </button>

              <button
                onClick={() => handleConfirmApply(selectedJobModal.id)}
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md flex items-center gap-1.5"
              >
                <Send className="w-4 h-4" />
                <span>Submit 1-Click Application</span>
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
