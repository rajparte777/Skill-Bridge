import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Compass,
  Sparkles,
  CheckCircle2,
  Clock,
  BookOpen,
  ArrowRight,
  ChevronDown,
  Play,
  FileText,
  ExternalLink,
  Layers,
  Wand2,
  CheckCircle,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';

export const RoadmapPage = () => {
  const {
    roadmaps,
    selectedRoadmapId,
    setSelectedRoadmapId,
    toggleRoadmapNode,
    addToast
  } = useApp();

  const [activeNodeModal, setActiveNodeModal] = useState(null);
  const [generateModalOpen, setGenerateModalOpen] = useState(false);
  const [targetRole, setTargetRole] = useState('Full-Stack Java Cloud Developer');
  const [targetTimeline, setTargetTimeline] = useState('3 Months');
  const [experienceLevel, setExperienceLevel] = useState('Intermediate');
  const [isGenerating, setIsGenerating] = useState(false);

  const currentRoadmap = roadmaps[selectedRoadmapId] || roadmaps['java-developer'];

  const handleGenerateCustomRoadmap = (e) => {
    e.preventDefault();
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGenerateModalOpen(false);
      addToast({
        title: 'New AI Roadmap Generated! 🚀',
        message: `Tailored curriculum created for "${targetRole}" over ${targetTimeline}.`,
        type: 'success'
      });
    }, 1200);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white border border-indigo-700/40 shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="primary" size="sm">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" /> AI Adaptive Curriculum
            </Badge>
            <span className="text-xs text-slate-300 font-mono">Completion: {currentRoadmap.completionRate}%</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            {currentRoadmap.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            {currentRoadmap.description}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setGenerateModalOpen(true)}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950 font-bold text-xs sm:text-sm shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            <Wand2 className="w-4 h-4 text-slate-950" />
            <span>Generate My AI Roadmap</span>
          </button>
        </div>
      </div>

      {/* Roadmap Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {Object.keys(roadmaps).map((key) => {
          const rm = roadmaps[key];
          const isSelected = selectedRoadmapId === key;
          return (
            <button
              key={key}
              onClick={() => setSelectedRoadmapId(key)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 ${
                isSelected
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{rm.title}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                {rm.completionRate}%
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Vertical Timeline Roadmap Visualizer */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Skill Progression Flow
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Click any node to open learning resources, code exercises, and mark completion.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Completed
            </span>
            <span className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse"></span> In Progress
            </span>
            <span className="flex items-center gap-1.5 text-slate-400 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700"></span> Next Up
            </span>
          </div>
        </div>

        {/* Timeline Nodes */}
        <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-emerald-500 before:via-indigo-500 before:to-slate-300 dark:before:to-slate-800">
          {currentRoadmap.nodes.map((node, index) => {
            const isCompleted = node.status === 'completed' || node.progress === 100;
            const isInProgress = node.status === 'in-progress' || (node.progress > 0 && node.progress < 100);

            return (
              <div
                key={node.id}
                className="relative group cursor-pointer"
                onClick={() => setActiveNodeModal(node)}
              >
                {/* Node Bullet */}
                <div
                  className={`absolute -left-6 sm:-left-8 top-4 w-7 h-7 rounded-full flex items-center justify-center border-2 shadow-md transition-transform group-hover:scale-125 z-10 ${
                    isCompleted
                      ? 'bg-emerald-500 border-white dark:border-slate-900 text-white'
                      : isInProgress
                      ? 'bg-indigo-600 border-indigo-200 dark:border-indigo-900 text-white animate-pulse'
                      : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <span className="text-[11px] font-bold">{index + 1}</span>
                  )}
                </div>

                {/* Node Card */}
                <div
                  className={`p-5 rounded-2xl border transition-all duration-200 ${
                    isInProgress
                      ? 'bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-500/50 shadow-md'
                      : isCompleted
                      ? 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-emerald-500/50'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 opacity-90'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {node.title}
                      </h4>
                      {isCompleted && (
                        <Badge variant="emerald" size="sm">Completed ✓</Badge>
                      )}
                      {isInProgress && (
                        <Badge variant="primary" size="sm">Current Focus</Badge>
                      )}
                      {!isCompleted && !isInProgress && node.badge && (
                        <Badge variant="amber" size="sm">{node.badge}</Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {node.duration}
                      </span>
                      <span className="font-bold text-slate-700 dark:text-slate-300">
                        {node.progress}%
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                    {node.description}
                  </p>

                  {/* Progress Bar */}
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-3">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isCompleted ? 'bg-emerald-500' : isInProgress ? 'bg-indigo-600' : 'bg-slate-400'
                      }`}
                      style={{ width: `${node.progress}%` }}
                    />
                  </div>

                  {/* Quick Card Footer */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs">
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" />
                      {node.resources?.length || 2} Curated Resources
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleRoadmapNode(selectedRoadmapId, node.id);
                      }}
                      className={`px-3 py-1 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1 ${
                        isCompleted
                          ? 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-rose-100 dark:hover:bg-rose-950/60 hover:text-rose-600'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
                      }`}
                    >
                      {isCompleted ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Done (Click to undo)</span>
                        </>
                      ) : (
                        <>
                          <span>Mark as Complete</span>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Node Detail Modal */}
      {activeNodeModal && (
        <Modal
          isOpen={!!activeNodeModal}
          onClose={() => setActiveNodeModal(null)}
          title={activeNodeModal.title}
          subtitle={`Estimated Time: ${activeNodeModal.duration} • Current Progress: ${activeNodeModal.progress}%`}
        >
          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Topic Overview
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeNodeModal.description}
              </p>
            </div>

            {/* Practical Checkpoints */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Hands-on Milestones to Build:
              </h4>
              <div className="space-y-2">
                {(activeNodeModal.tasks || ['Complete interactive tutorial', 'Build sample application repository', 'Pass assessment test']).map((task, i) => (
                  <div key={i} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                    <span>{task}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Resources */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Recommended Learning Resources:
              </h4>
              <div className="space-y-2">
                {(activeNodeModal.resources || [
                  { title: 'Official Documentation & Guides', type: 'Documentation', duration: '2h', url: '#' },
                  { title: 'Full Stack Masterclass Lecture', type: 'Video Course', duration: '4h 30m', url: '#' }
                ]).map((res, idx) => (
                  <a
                    key={idx}
                    href={res.url}
                    onClick={(e) => {
                      e.preventDefault();
                      addToast({ title: 'Resource Opened', message: `Opened "${res.title}" in learning player.`, type: 'info' });
                    }}
                    className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                        <Play className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                          {res.title}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {res.type} • {res.duration}
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-indigo-500" />
                  </a>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <button
                onClick={() => setActiveNodeModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Close
              </button>

              <button
                onClick={() => {
                  toggleRoadmapNode(selectedRoadmapId, activeNodeModal.id);
                  setActiveNodeModal(null);
                }}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md transition-colors"
              >
                {activeNodeModal.status === 'completed' ? 'Mark as In-Progress' : 'Mark as Complete ✓'}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* "Generate My AI Roadmap" Modal */}
      {generateModalOpen && (
        <Modal
          isOpen={generateModalOpen}
          onClose={() => setGenerateModalOpen(false)}
          title="Generate Custom AI Learning Roadmap"
          subtitle="Tell our AI your target role and goals to synthesize a step-by-step curriculum."
        >
          <form onSubmit={handleGenerateCustomRoadmap} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Target Engineering Role / Career Goal
              </label>
              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Full-Stack Java Cloud Developer">Full-Stack Java Cloud Developer (TechNova Fit)</option>
                <option value="AI / LLM Application Engineer">AI / LLM Application Engineer (Apex AI Fit)</option>
                <option value="Cloud DevOps & Kubernetes Architect">Cloud DevOps & Kubernetes Architect</option>
                <option value="React & Next.js Frontend Specialist">React & Next.js Frontend Specialist</option>
                <option value="Distributed Backend & Go Developer">Distributed Backend & Go Developer</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Target Timeline
                </label>
                <select
                  value={targetTimeline}
                  onChange={(e) => setTargetTimeline(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                >
                  <option value="1 Month (Intensive)">1 Month (Intensive)</option>
                  <option value="3 Months (Recommended)">3 Months (Recommended)</option>
                  <option value="6 Months (Part-Time)">6 Months (Part-Time)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Current Level
                </label>
                <select
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate (Alex's Profile)</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/40 text-xs text-indigo-800 dark:text-indigo-300">
              ⚡ Our AI analyzes over 10,000 live tech job descriptions to assemble the exact libraries, projects, and diagnostic tests needed.
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setGenerateModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isGenerating}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white text-xs font-bold shadow-md hover:from-indigo-700 hover:to-cyan-600 flex items-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Synthesizing Nodes...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate AI Roadmap</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
