import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FolderGit2,
  Search,
  Filter,
  Users,
  Clock,
  Code2,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  MessageSquare,
  Sparkles,
  Plus,
  Send,
  UserCheck,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';

export const ProjectsPage = () => {
  const {
    projects,
    selectedProjectId,
    setSelectedProjectId,
    joinProject,
    addProjectComment,
    toggleProjectTask,
    studentUser,
    addToast
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [newCommentText, setNewCommentText] = useState('');
  const [createProjectModalOpen, setCreateProjectModalOpen] = useState(false);

  const activeProject = projects.find(p => p.id === selectedProjectId);

  const technologiesList = ['All', 'Java', 'Spring Boot', 'React', 'Python', 'Docker', 'AWS', 'WebSocket', 'Kubernetes'];
  const categoriesList = ['All', 'Full Stack & Cloud', 'AI & Data Engineering', 'Full Stack & WebSockets', 'Cloud & Infrastructure'];

  // Filter projects
  const filteredProjects = projects.filter(proj => {
    const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          proj.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTech = selectedTech === 'All' || proj.technologies.some(t => t.toLowerCase() === selectedTech.toLowerCase());
    const matchesDiff = selectedDifficulty === 'All' || proj.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();
    const matchesCat = selectedCategory === 'All' || proj.category === selectedCategory;
    return matchesSearch && matchesTech && matchesDiff && matchesCat;
  });

  const handlePostComment = (e) => {
    e.preventDefault();
    if (!newCommentText.trim() || !activeProject) return;
    addProjectComment(activeProject.id, newCommentText);
    setNewCommentText('');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-800/40 shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="cyan" size="sm">
              <FolderGit2 className="w-3.5 h-3.5" /> Collaborative Sprints
            </Badge>
            <span className="text-xs text-slate-300">2,000+ Production Repositories</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Real-World Project Collaboration
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Gain verified experience by building multi-tier applications in agile teams with code reviews from senior industry mentors.
          </p>
        </div>

        <button
          onClick={() => {
            addToast({
              title: 'Create Project Proposal',
              message: 'Submit your architectural RFC to invite peers and receive mentor sponsorship.',
              type: 'info'
            });
            setCreateProjectModalOpen(true);
          }}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold text-xs sm:text-sm shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Propose New Project</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search projects by keywords, architecture, database..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Difficulty Filter */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Difficulty:</span>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              <option value="All">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              {categoriesList.map((cat, i) => (
                <option key={i} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-1">
          <span className="text-xs text-slate-400 font-medium shrink-0">Tech:</span>
          {technologiesList.map((tech) => (
            <button
              key={tech}
              onClick={() => setSelectedTech(tech)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedTech === tech
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((proj) => {
          const isFull = proj.teamMembersCount >= proj.teamCapacity;

          return (
            <div
              key={proj.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-indigo-500/50 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Top badges */}
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={proj.difficulty === 'Advanced' ? 'purple' : 'primary'} size="sm">
                    {proj.difficulty}
                  </Badge>
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {proj.duration}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                      <Users className="w-3.5 h-3.5 text-indigo-500" /> {proj.teamMembersCount}/{proj.teamCapacity} Members
                    </span>
                  </div>
                </div>

                {/* Title & Desc */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                    {proj.description}
                  </p>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-semibold border border-slate-200 dark:border-slate-700/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Mentor Endorsement */}
                {proj.mentor && (
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={proj.mentor.avatar}
                        alt={proj.mentor.name}
                        className="w-8 h-8 rounded-xl object-cover ring-1 ring-indigo-500/30"
                      />
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1">
                          {proj.mentor.name}
                          <Badge variant="emerald" size="sm">Mentor Verified ✓</Badge>
                        </div>
                        <div className="text-[10px] text-slate-400">{proj.mentor.company}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Progress & Actions */}
              <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">Sprint Progress</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">{proj.progress}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 transition-all duration-500"
                    style={{ width: `${proj.progress}%` }}
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => setSelectedProjectId(proj.id)}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>View Project Board</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => {
                      if (proj.isJoined) {
                        addToast({ title: 'Already a Member', message: 'You are an active contributor in this project sprint.', type: 'info' });
                      } else {
                        joinProject(proj.id, proj.openRoles[0]?.role || 'Contributor');
                      }
                    }}
                    className={`py-2.5 px-4 rounded-xl text-xs font-bold shadow-sm transition-colors ${
                      proj.isJoined
                        ? 'bg-emerald-600 text-white'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    }`}
                  >
                    {proj.isJoined ? 'Joined ✓' : 'Join Project'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <Modal
          isOpen={!!activeProject}
          onClose={() => setSelectedProjectId(null)}
          title={activeProject.title}
          subtitle={`Category: ${activeProject.category} • Mentor: ${activeProject.mentor?.name}`}
          maxWidth="max-w-4xl"
        >
          <div className="space-y-6">
            {/* Overview */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Project Overview
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeProject.description}
              </p>
            </div>

            {/* Quick Links / Repo */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={activeProject.githubRepo}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
              >
                <Code2 className="w-4 h-4" />
                <span>GitHub Repository</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>

              <a
                href={activeProject.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-600 text-white text-xs font-semibold hover:bg-cyan-500 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Staging Demo</span>
              </a>
            </div>

            {/* Open Roles & Join Section */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Open Team Roles
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeProject.openRoles?.map((role, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/40 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {role.role}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                        Skills: {role.requiredSkills.join(', ')}
                      </div>
                    </div>
                    <button
                      onClick={() => joinProject(activeProject.id, role.role)}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold shrink-0"
                    >
                      Apply Role
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Task Kanban */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Sprint Tasks & Slices
                </h4>
                <span className="text-[11px] text-slate-400">Click checkboxes to toggle status</span>
              </div>
              <div className="space-y-2">
                {activeProject.tasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => toggleProjectTask(activeProject.id, task.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-colors cursor-pointer ${
                      task.status === 'done'
                        ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/60 dark:border-emerald-800/40 text-slate-600 dark:text-slate-400 line-through'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold ${task.status === 'done' ? 'bg-emerald-500 text-white' : 'border border-slate-400'}`}>
                        {task.status === 'done' && '✓'}
                      </div>
                      <span className="text-xs font-semibold">{task.title}</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      Assignee: {task.assignee}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mentor Code Review Feedback */}
            {activeProject.mentor && (
              <div className="p-4 rounded-2xl bg-purple-50/60 dark:bg-purple-950/30 border border-purple-200/60 dark:border-purple-800/40 space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant="purple" size="sm">Mentor Feedback</Badge>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{activeProject.mentor.name}</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 italic">
                  "{activeProject.mentor.verifiedReview}"
                </p>
              </div>
            )}

            {/* Discussion Thread */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Team Discussion & PR Comments
              </h4>
              <div className="space-y-2.5 max-h-48 overflow-y-auto mb-3">
                {activeProject.discussions.map((disc) => (
                  <div key={disc.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-slate-900 dark:text-white">{disc.author}</span>
                      <span className="text-[10px] text-slate-400">{disc.time}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {disc.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Add Comment Input */}
              <form onSubmit={handlePostComment} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Leave a question or note for the team/mentor..."
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                  className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-sm transition-colors flex items-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          </div>
        </Modal>
      )}

      {/* Propose Project Modal */}
      {createProjectModalOpen && (
        <Modal
          isOpen={createProjectModalOpen}
          onClose={() => setCreateProjectModalOpen(false)}
          title="Propose a Collaborative Project"
          subtitle="Define an architectural scope and invite students and mentors to build."
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCreateProjectModalOpen(false);
              addToast({
                title: 'Project Proposal Submitted!',
                message: 'Your project RFC has been posted to the discovery board.',
                type: 'success'
              });
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Project Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Distributed Video Transcoding Cluster"
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Required Tech Stack (comma separated)
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Go, Docker, AWS S3, FFmpeg, React"
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Project Scope & Deliverables
              </label>
              <textarea
                rows={3}
                required
                placeholder="Describe the architectural problem and target goals..."
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
              />
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setCreateProjectModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md"
              >
                Submit Proposal
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
