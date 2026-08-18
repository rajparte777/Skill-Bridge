import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  CheckCircle2,
  Clock,
  Award,
  AlertCircle,
  Play,
  RotateCcw,
  Sparkles,
  CheckCircle,
  XCircle,
  ArrowRight,
  ShieldCheck,
  Share2,
  Download,
  Filter,
  Cpu,
  BookOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';

export const AssessmentsPage = () => {
  const {
    assessments,
    activeAssessment,
    startAssessment,
    finishAssessment,
    assessmentResult,
    setAssessmentResult,
    setCurrentView,
    addToast
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(30 * 60);
  const [certificateModalOpen, setCertificateModalOpen] = useState(false);

  const categories = [
    'All',
    'Programming',
    'Web Development',
    'Cloud Computing',
    'AI / Machine Learning',
    'Database',
    'Soft Skills'
  ];

  // Timer countdown when active test is running
  useEffect(() => {
    let interval = null;
    if (activeAssessment) {
      interval = setInterval(() => {
        setTimeLeftSeconds(prev => {
          if (prev <= 1) {
            handleSubmitTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeAssessment, selectedAnswers]);

  const handleStart = (id) => {
    setSelectedAnswers({});
    setCurrentQuestionIdx(0);
    setTimeLeftSeconds(30 * 60);
    startAssessment(id);
  };

  const handleSelectOption = (questionId, optionIdx) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: optionIdx
    }));
  };

  const handleSubmitTest = () => {
    if (!activeAssessment) return;
    const questions = activeAssessment.questions;
    let correctCount = 0;

    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correctCount += 1;
      }
    });

    const score = Math.round((correctCount / questions.length) * 100);
    const passed = score >= activeAssessment.passingScore;

    if (passed) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    const result = {
      assessmentTitle: activeAssessment.title,
      category: activeAssessment.category,
      badgeAwarded: activeAssessment.badgeAwarded,
      totalQuestions: questions.length,
      correctCount,
      incorrectCount: questions.length - correctCount,
      score,
      passed,
      skillLevel: score >= 85 ? 'Advanced (Expert)' : score >= 70 ? 'Intermediate (Proficient)' : 'Developing',
      areasToImprove: score >= 85
        ? ['Distributed Caching Patterns', 'High Throughput Load Testing']
        : ['Java Collections Framework and Memory Pool internals', 'Thread Safety & Concurrent Mutex'],
      aiRecommendation: score >= 85
        ? "Excellent performance! You demonstrate production-level mastery. Recommend taking the Microservices & Distributed Systems assessment next."
        : "Improve your knowledge of Java Collections and Multithreading. Review the recommended roadmap modules and retake to boost your verified score to 90%+."
    };

    finishAssessment(result);
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  const filteredAssessments = assessments.filter(a => {
    if (selectedCategory === 'All') return true;
    return a.category === selectedCategory;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* ================= VIEW 1: ACTIVE ASSESSMENT TEST RUNNER ================= */}
      {activeAssessment && (
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Active Quiz Header */}
          <div className="p-6 rounded-3xl bg-slate-900 text-white border border-indigo-500/30 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="primary" size="sm">Proctored Diagnostic</Badge>
                <span className="text-xs text-slate-400 font-mono">
                  Question {currentQuestionIdx + 1} of {activeAssessment.questions.length}
                </span>
              </div>
              <h2 className="text-xl font-bold mt-1 text-white">
                {activeAssessment.title}
              </h2>
            </div>

            <div className="flex items-center gap-3 bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700">
              <Clock className="w-5 h-5 text-amber-400 animate-pulse" />
              <div className="text-left">
                <div className="text-[10px] text-slate-400 uppercase font-bold">Time Remaining</div>
                <div className="text-base font-mono font-bold text-amber-400">
                  {formatTime(timeLeftSeconds)}
                </div>
              </div>
            </div>
          </div>

          {/* Question Stepper Indicator */}
          <div className="flex gap-2">
            {activeAssessment.questions.map((q, idx) => {
              const isAnswered = selectedAnswers[q.id] !== undefined;
              const isCurrent = currentQuestionIdx === idx;
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestionIdx(idx)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                    isCurrent
                      ? 'bg-indigo-600 text-white ring-2 ring-indigo-400'
                      : isAnswered
                      ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400'
                  }`}
                >
                  Q{idx + 1} {isAnswered && '✓'}
                </button>
              );
            })}
          </div>

          {/* Question Card */}
          {activeAssessment.questions[currentQuestionIdx] && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  Question {currentQuestionIdx + 1} of {activeAssessment.questions.length}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
                  {activeAssessment.questions[currentQuestionIdx].question}
                </h3>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {activeAssessment.questions[currentQuestionIdx].options.map((opt, optIdx) => {
                  const qId = activeAssessment.questions[currentQuestionIdx].id;
                  const isSelected = selectedAnswers[qId] === optIdx;

                  return (
                    <div
                      key={optIdx}
                      onClick={() => handleSelectOption(qId, optIdx)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/60 ring-2 ring-indigo-500/40 text-slate-900 dark:text-white'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs font-bold mt-0.5 shrink-0 ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-600 text-white'
                            : 'border-slate-400 text-transparent'
                        }`}
                      >
                        ✓
                      </div>
                      <span className="text-xs sm:text-sm leading-relaxed">{opt}</span>
                    </div>
                  );
                })}
              </div>

              {/* Navigation & Submit Buttons */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  disabled={currentQuestionIdx === 0}
                  onClick={() => setCurrentQuestionIdx(prev => Math.max(0, prev - 1))}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
                >
                  Previous Question
                </button>

                <div className="flex items-center gap-3">
                  {currentQuestionIdx < activeAssessment.questions.length - 1 ? (
                    <button
                      onClick={() => setCurrentQuestionIdx(prev => prev + 1)}
                      className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md transition-colors"
                    >
                      Next Question →
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmitTest}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-bold shadow-lg transition-all"
                    >
                      Submit Assessment & Verify
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= VIEW 2: POST-ASSESSMENT DIAGNOSTIC RESULTS ================= */}
      {!activeAssessment && assessmentResult && (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-6 text-center">
            {/* Pass / Fail Icon Banner */}
            <div className="mx-auto w-16 h-16 rounded-3xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-500/40 text-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 animate-bounce">
              <Award className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <Badge variant="emerald" size="md">
                Verified Skill Score: {assessmentResult.score}/100
              </Badge>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                {assessmentResult.assessmentTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Diagnostic Assessment completed with verified proctoring score.
              </p>
            </div>

            {/* Score Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="text-xs text-slate-400 font-medium">Total Score</div>
                <div className="text-xl font-black text-indigo-600 dark:text-indigo-400">{assessmentResult.score}%</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="text-xs text-slate-400 font-medium">Correct</div>
                <div className="text-xl font-black text-emerald-500">{assessmentResult.correctCount} / {assessmentResult.totalQuestions}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="text-xs text-slate-400 font-medium">Skill Level</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white mt-1">{assessmentResult.skillLevel}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="text-xs text-slate-400 font-medium">Status</div>
                <div className="text-xs font-bold text-emerald-500 mt-1">Passed ✓</div>
              </div>
            </div>

            {/* AI Recommendation Box */}
            <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/40 text-left space-y-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">AI Diagnostic Recommendation</h4>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                "{assessmentResult.aiRecommendation}"
              </p>
            </div>

            {/* Areas to improve */}
            <div className="text-left space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Key Areas to Sharpen:
              </h4>
              <div className="flex flex-wrap gap-2">
                {assessmentResult.areasToImprove.map((area, i) => (
                  <span key={i} className="text-xs px-3 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 font-semibold">
                    ⚡ {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setCertificateModalOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md flex items-center gap-1.5"
              >
                <Award className="w-4 h-4" />
                <span>View Verified Certificate</span>
              </button>
              <button
                onClick={() => setCurrentView('portfolio')}
                className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Show in Portfolio</span>
              </button>
              <button
                onClick={() => setAssessmentResult(null)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-500 hover:underline"
              >
                Return to Assessment Catalog
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= VIEW 3: ASSESSMENT CATALOG ================= */}
      {!activeAssessment && !assessmentResult && (
        <>
          {/* Header Banner */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 text-white border border-indigo-800/40 shadow-xl">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="emerald" size="sm">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Skill Verification Engine
                </Badge>
                <span className="text-xs text-slate-300">8 Assessments Passed</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                Skill Assessments & Benchmarking
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Test and verify your technical and professional skills with industry-standard timed quizzes. Passed assessments automatically unlock verified badges on your public portfolio.
              </p>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Assessment Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAssessments.map((asmt) => (
              <div
                key={asmt.id}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-indigo-500/50 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="primary" size="sm">{asmt.category}</Badge>
                    <span className="text-xs text-slate-400 font-semibold">{asmt.difficulty}</span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {asmt.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                      {asmt.description}
                    </p>
                  </div>

                  {/* Metadata Chips */}
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300 py-1">
                    <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <Clock className="w-3.5 h-3.5 text-indigo-500" />
                      <span>{asmt.durationMinutes} Minutes</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <Award className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Pass: {asmt.passingScore}%</span>
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => handleStart(asmt.id)}
                    className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2 group"
                  >
                    <span>Start Assessment</span>
                    <Play className="w-3.5 h-3.5 fill-white group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Verified Certificate Modal */}
      {certificateModalOpen && (
        <Modal
          isOpen={certificateModalOpen}
          onClose={() => setCertificateModalOpen(false)}
          title="Verified Skill Certificate"
          subtitle="Cryptographically verified on Skill Bridge network"
          maxWidth="max-w-xl"
        >
          <div className="space-y-6 text-center">
            <div className="p-8 rounded-3xl bg-gradient-to-b from-indigo-900 to-slate-950 text-white border-2 border-indigo-500/50 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/20 rounded-full blur-2xl pointer-events-none"></div>

              <div className="flex justify-between items-center pb-4 border-b border-indigo-800/60">
                <span className="text-xs font-mono text-cyan-300">CERTIFICATE ID: SB-98421-2026</span>
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
              </div>

              <div className="py-6 space-y-2">
                <p className="text-xs uppercase tracking-widest text-slate-400">This certifies that</p>
                <h3 className="text-2xl font-black text-white">Alex Johnson</h3>
                <p className="text-xs text-slate-300">has successfully passed the verified diagnostic assessment:</p>
                <h4 className="text-lg font-bold text-cyan-300 pt-2">Java Fundamentals & OOP Diagnostic</h4>
                <p className="text-xs text-emerald-400 font-semibold">Verified Score: 85% • Expert Distinction</p>
              </div>

              <div className="pt-4 border-t border-indigo-800/60 flex items-center justify-between text-[11px] text-slate-400">
                <span>Issued by Skill Bridge</span>
                <span>Date: August 2026</span>
              </div>
            </div>

            <div className="flex justify-center gap-3">
              <button
                onClick={() => addToast({ title: 'Certificate Downloaded', message: 'PDF certificate saved to your downloads.', type: 'success' })}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md"
              >
                <Download className="w-4 h-4" /> Download PDF
              </button>
              <button
                onClick={() => addToast({ title: 'Link Copied', message: 'Verification URL copied to clipboard.', type: 'info' })}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5"
              >
                <Share2 className="w-4 h-4" /> Share Link
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
