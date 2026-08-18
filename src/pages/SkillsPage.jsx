import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Cpu,
  ShieldCheck,
  Award,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Plus,
  Play,
  Layers,
  Filter
} from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';

export const SkillsPage = () => {
  const { studentUser, startAssessment, setCurrentView, addToast } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [addSkillModalOpen, setAddSkillModalOpen] = useState(false);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState('Backend');

  const categories = ['All', 'Backend', 'Frontend', 'Database', 'DevOps', 'Cloud', 'Architecture'];

  const filteredSkills = studentUser.skills.filter(s => {
    if (selectedCategory === 'All') return true;
    return s.category === selectedCategory;
  });

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    studentUser.skills.push({
      name: newSkillName,
      level: 40,
      verified: false,
      category: newSkillCategory,
      status: 'Learning',
      badge: 'Self-Assessed'
    });
    setAddSkillModalOpen(false);
    setNewSkillName('');
    addToast({
      title: 'Skill Added to Portfolio! 🎯',
      message: `Added ${newSkillName} under ${newSkillCategory}. Take an assessment to verify.`,
      type: 'success'
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 text-white border border-indigo-800/40 shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="emerald" size="sm">
              <ShieldCheck className="w-3.5 h-3.5" /> 5 Verified Skills
            </Badge>
            <span className="text-xs text-slate-300">Targeting Junior Cloud Backend Role</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            My Technical Skills & Verification Ledger
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Skills are verified through timed diagnostic assessments, mentor pull request reviews, and completed production repositories.
          </p>
        </div>

        <button
          onClick={() => setAddSkillModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950 font-bold text-xs shadow-lg transition-all flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4 text-slate-950" />
          <span>Add Custom Skill</span>
        </button>
      </div>

      {/* Categories Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSkills.map((skill, idx) => {
          let barColor = 'bg-emerald-500';
          if (skill.level < 40) barColor = 'bg-rose-500';
          else if (skill.level < 70) barColor = 'bg-amber-500';

          return (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-indigo-500/50 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">
                    {skill.category}
                  </span>
                  {skill.verified ? (
                    <Badge variant="emerald" size="sm">
                      <ShieldCheck className="w-3 h-3" /> Verified ✓
                    </Badge>
                  ) : (
                    <Badge variant="amber" size="sm">
                      {skill.status}
                    </Badge>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {skill.name}
                  </h3>
                  <div className="flex items-center justify-between text-xs mt-1.5">
                    <span className="text-slate-500 dark:text-slate-400 font-medium">Proficiency Level</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{skill.level}%</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-400 font-mono">
                  {skill.verified ? 'Verified via Proctored Test' : 'Assessment Available'}
                </span>

                <button
                  onClick={() => {
                    if (skill.name.toLowerCase().includes('java')) {
                      startAssessment('asmt-1');
                    } else if (skill.name.toLowerCase().includes('react')) {
                      startAssessment('asmt-2');
                    } else if (skill.name.toLowerCase().includes('aws') || skill.name.toLowerCase().includes('docker')) {
                      startAssessment('asmt-3');
                    } else {
                      startAssessment('asmt-1');
                    }
                  }}
                  className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-bold hover:bg-indigo-100 flex items-center gap-1 shrink-0"
                >
                  <Play className="w-3 h-3 fill-indigo-600 dark:fill-indigo-400" />
                  <span>{skill.verified ? 'Retake' : 'Verify'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Custom Skill Modal */}
      {addSkillModalOpen && (
        <Modal
          isOpen={addSkillModalOpen}
          onClose={() => setAddSkillModalOpen(false)}
          title="Add New Skill to Profile"
          subtitle="Declare technical competencies to include in your AI roadmap."
        >
          <form onSubmit={handleAddSkill} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Skill Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. GraphQL, Redis, Terraform, Rust"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Category
              </label>
              <select
                value={newSkillCategory}
                onChange={(e) => setNewSkillCategory(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
              >
                <option value="Backend">Backend</option>
                <option value="Frontend">Frontend</option>
                <option value="Database">Database</option>
                <option value="DevOps">DevOps</option>
                <option value="Cloud">Cloud</option>
                <option value="Architecture">Architecture</option>
              </select>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setAddSkillModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md"
              >
                Add Skill
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
