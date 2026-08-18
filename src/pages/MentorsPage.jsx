import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Users,
  Star,
  Clock,
  Briefcase,
  Search,
  Calendar,
  MessageSquare,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  MapPin,
  Sparkles,
  ArrowRight,
  Send
} from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';

export const MentorsPage = () => {
  const { mentors, selectedMentor, setSelectedMentor, bookMentorSession, bookedSessions, addToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState('All');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [sessionTopic, setSessionTopic] = useState('Spring Boot Microservices & AWS Deep Dive');

  const filteredMentors = mentors.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTech = selectedTech === 'All' || m.skills.some(s => s.toLowerCase() === selectedTech.toLowerCase());
    return matchesSearch && matchesTech;
  });

  const handleOpenBooking = (mentor) => {
    setSelectedMentor(mentor);
    setSelectedSlot(mentor.availability[0] || 'Tomorrow at 3:00 PM PST');
    setBookingModalOpen(true);
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!selectedMentor) return;
    bookMentorSession(selectedMentor, selectedSlot, sessionTopic);
    setBookingModalOpen(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 text-white border border-purple-800/40 shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="purple" size="sm">
              <Users className="w-3.5 h-3.5" /> 500+ Verified Tech Mentors
            </Badge>
            <span className="text-xs text-slate-300">FAANG & Top SaaS Leads</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Expert 1:1 Mentorship Platform
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Connect directly with senior engineers and architects from AWS, Google, Netflix, and CloudScale for code reviews, architectural advice, and mock interviews.
          </p>
        </div>

        {bookedSessions.length > 0 && (
          <div className="p-3.5 rounded-2xl bg-purple-900/60 border border-purple-500/40 text-xs shrink-0">
            <div className="text-purple-300 font-bold flex items-center gap-1.5 mb-1">
              <Calendar className="w-3.5 h-3.5" /> Upcoming Session
            </div>
            <div className="font-semibold text-white">{bookedSessions[0].mentorName}</div>
            <div className="text-[11px] text-slate-300">{bookedSessions[0].slot}</div>
          </div>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search mentors by name, company (AWS, Google, Netflix), role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
          {['All', 'Java', 'Python', 'AWS', 'React', 'Docker', 'System Design'].map((tech) => (
            <button
              key={tech}
              onClick={() => setSelectedTech(tech)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedTech === tech
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      {/* Mentors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredMentors.map((mentor) => (
          <div
            key={mentor.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-purple-500/50 transition-all flex flex-col justify-between group"
          >
            <div className="space-y-4">
              {/* Profile Card Header */}
              <div className="flex items-start gap-4">
                <img
                  src={mentor.avatar}
                  alt={mentor.name}
                  className="w-16 h-16 rounded-2xl object-cover ring-2 ring-purple-500/40 shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white truncate">
                      {mentor.name}
                    </h3>
                    <div className="flex items-center gap-1 text-amber-400 text-xs font-bold shrink-0">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{mentor.rating}</span>
                      <span className="text-slate-400 font-normal">({mentor.reviewsCount})</span>
                    </div>
                  </div>

                  <p className="text-xs font-semibold text-purple-600 dark:text-purple-400 mt-0.5">
                    {mentor.role}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {mentor.company} • {mentor.yearsExperience} Years Exp
                  </p>
                </div>
              </div>

              {/* Bio summary */}
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                {mentor.about}
              </p>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {mentor.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-semibold border border-slate-200 dark:border-slate-700/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Mentees & Rate */}
              <div className="p-3 rounded-2xl bg-purple-50/50 dark:bg-purple-950/30 border border-purple-200/60 dark:border-purple-800/40 flex items-center justify-between text-xs">
                <span className="text-purple-800 dark:text-purple-300 font-semibold">
                  👥 {mentor.menteesCount} Mentees Guided
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                  {mentor.hourlyRate}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <button
                onClick={() => setSelectedMentor(mentor)}
                className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-xs font-bold transition-colors"
              >
                View Profile
              </button>
              <button
                onClick={() => handleOpenBooking(mentor)}
                className="flex-1 py-2.5 px-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-600/20 transition-colors flex items-center justify-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Request Mentorship</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Mentor Profile Full Modal */}
      {selectedMentor && !bookingModalOpen && (
        <Modal
          isOpen={!!selectedMentor && !bookingModalOpen}
          onClose={() => setSelectedMentor(null)}
          title={`${selectedMentor.name} - Profile`}
          subtitle={`${selectedMentor.role} at ${selectedMentor.company}`}
          maxWidth="max-w-3xl"
        >
          <div className="space-y-6">
            {/* Header info */}
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <img
                src={selectedMentor.avatar}
                alt={selectedMentor.name}
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-purple-500/40"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{selectedMentor.name}</h3>
                  <Badge variant="purple" size="sm">★ {selectedMentor.rating} ({selectedMentor.reviewsCount} reviews)</Badge>
                </div>
                <p className="text-xs text-purple-600 dark:text-purple-400 font-semibold">{selectedMentor.role} @ {selectedMentor.company}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{selectedMentor.location} • {selectedMentor.yearsExperience} yrs experience</p>
              </div>
            </div>

            {/* About */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">About the Mentor</h4>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{selectedMentor.about}</p>
            </div>

            {/* Experience timeline */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Work History & Roles</h4>
              <div className="space-y-2">
                {selectedMentor.experience?.map((exp, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs border border-slate-200 dark:border-slate-700">
                    <div className="flex justify-between font-bold text-slate-900 dark:text-white">
                      <span>{exp.role}</span>
                      <span className="text-slate-400 font-normal">{exp.period}</span>
                    </div>
                    <div className="text-purple-600 dark:text-purple-400 font-medium">{exp.company}</div>
                    <p className="text-slate-600 dark:text-slate-300 mt-1 text-[11px]">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Student Reviews */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Student Feedback & Reviews</h4>
              <div className="space-y-2">
                {selectedMentor.reviews?.map((rev, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs border border-slate-200 dark:border-slate-700">
                    <div className="flex justify-between font-bold text-slate-900 dark:text-white mb-1">
                      <span>{rev.name}</span>
                      <span className="text-amber-400">{'★'.repeat(rev.rating)}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 italic">"{rev.comment}"</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking action button */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
              <button
                onClick={() => setSelectedMentor(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Close
              </button>
              <button
                onClick={() => handleOpenBooking(selectedMentor)}
                className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md"
              >
                Book 1:1 Session
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Book 1:1 Session Modal */}
      {bookingModalOpen && selectedMentor && (
        <Modal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          title={`Book 1:1 Session with ${selectedMentor.name}`}
          subtitle="Select a time slot and outline your technical questions"
        >
          <form onSubmit={handleConfirmBooking} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Available Time Slots:
              </label>
              <div className="space-y-2">
                {selectedMentor.availability?.map((slot, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedSlot(slot)}
                    className={`p-3 rounded-xl border cursor-pointer text-xs font-semibold transition-all flex items-center justify-between ${
                      selectedSlot === slot
                        ? 'border-purple-600 bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-300'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span>📅 {slot}</span>
                    {selectedSlot === slot && <CheckCircle2 className="w-4 h-4 text-purple-600" />}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Discussion Topic / PR Code Review Link
              </label>
              <input
                type="text"
                required
                value={sessionTopic}
                onChange={(e) => setSessionTopic(e.target.value)}
                placeholder="e.g. Spring Boot JWT Auth security review"
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
              />
            </div>

            <div className="pt-3 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setBookingModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm & Send Invite</span>
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
