import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FileText,
  UploadCloud,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Download,
  RotateCcw,
  ShieldCheck,
  CheckCircle,
  FileCheck,
  Zap,
  TrendingUp,
  FileCode,
  Layers
} from 'lucide-react';
import { Badge } from '../components/common/Badge';

export const ResumeAnalyzerPage = () => {
  const { sampleResumeText, addToast } = useApp();

  const [resumeContent, setResumeContent] = useState(sampleResumeText);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(100);
  const [hasScanned, setHasScanned] = useState(true);
  const [fileName, setFileName] = useState('Alex_Johnson_Resume_2026.pdf');

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      triggerScan();
    }
  };

  const triggerScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    setHasScanned(false);

    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setHasScanned(true);
          addToast({
            title: 'Resume Audit Complete! 📊',
            message: 'ATS Score: 82/100. 3 high-impact optimizations identified.',
            type: 'success'
          });
          return 100;
        }
        return prev + 20;
      });
    }, 200);
  };

  const handleDownloadOptimized = () => {
    const blob = new Blob([
      resumeContent + "\n\n[OPTIMIZED BY SKILL BRIDGE AI: ATS Keywords + Docker + AWS + Quantified Impact Metrics Included]"
    ], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Optimized_${fileName.replace('.pdf', '')}.txt`;
    a.click();
    addToast({
      title: 'Optimized Resume Downloaded! 📄',
      message: 'Downloaded keyword-enhanced resume draft with 95+ ATS formatting.',
      type: 'success'
    });
  };

  const analysisCategories = [
    { name: 'ATS Compatibility', score: 88, status: 'High', color: 'text-emerald-500' },
    { name: 'Technical Skills Alignment', score: 84, status: 'Good', color: 'text-indigo-500' },
    { name: 'Missing Industry Keywords', score: 72, status: 'Needs Action', color: 'text-amber-500' },
    { name: 'Experience Quality & Metrics', score: 80, status: 'Good', color: 'text-indigo-500' },
    { name: 'Formatting & Layout', score: 92, status: 'Excellent', color: 'text-emerald-500' },
    { name: 'Project Descriptions', score: 78, status: 'Can Improve', color: 'text-amber-500' }
  ];

  const missingKeywords = [
    { keyword: 'Docker', priority: 'High', reason: 'Required by 84% of Backend listings' },
    { keyword: 'AWS (ECS / S3)', priority: 'High', reason: 'Critical for TechNova job match' },
    { keyword: 'Microservices', priority: 'Medium', reason: 'Strengthens senior backend perception' },
    { keyword: 'CI/CD Pipelines', priority: 'Medium', reason: 'Standard devops requirement' }
  ];

  const recommendations = [
    {
      title: 'Add measurable achievements to your project descriptions.',
      detail: 'Replace "Built backend with Spring Boot" with "Engineered 12+ RESTful endpoints handling 500+ requests/sec with <50ms response latency".'
    },
    {
      title: 'Consider adding Docker and AWS to your skills section.',
      detail: 'Deploying your E-Commerce project to AWS ECS will eliminate your primary skill gap.'
    },
    {
      title: 'Use more industry-relevant ATS action verbs.',
      detail: 'Use verbs like "Architected", "Benchmarked", "Containerized", "Refactored" at the start of bullet points.'
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-teal-950 via-slate-900 to-indigo-950 text-white border border-teal-800/40 shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="emerald" size="sm">
              <Sparkles className="w-3.5 h-3.5" /> AI Resume Scanner v2.0
            </Badge>
            <span className="text-xs text-slate-300">Parsed across 500+ ATS Heuristics</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            AI Resume Analyzer & Optimizer
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Upload your resume to receive an automated ATS compatibility score, identify missing technical keywords, and download an AI-enhanced version.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={triggerScan}
            className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-lg transition-all flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Analyze Again</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Upload & Live Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Col (5 cols): Upload Zone & Source Viewer */}
        <div className="lg:col-span-5 space-y-6">
          {/* Drag & Drop Zone */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border-2 border-dashed border-slate-300 dark:border-slate-700 text-center space-y-4 hover:border-indigo-500 transition-colors">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto shadow-sm">
              <UploadCloud className="w-7 h-7" />
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Upload Your Resume
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Drag and drop your file here, or browse from computer.
              </p>
              <p className="text-[10px] text-slate-400 font-mono">
                Supported formats: PDF, DOCX (Max 10MB)
              </p>
            </div>

            <div className="flex items-center justify-center gap-3">
              <label className="cursor-pointer px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition-colors">
                <span>Browse File</span>
                <input
                  type="file"
                  accept=".pdf,.docx,.txt"
                  className="hidden"
                  onChange={handleFileUpload}
                />
              </label>

              <button
                onClick={triggerScan}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors"
              >
                Load Sample
              </button>
            </div>

            {fileName && (
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-indigo-500" />
                  {fileName}
                </span>
                <Badge variant="emerald" size="sm">Loaded ✓</Badge>
              </div>
            )}
          </div>

          {/* Resume Raw Text Preview */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Extracted Resume Content
              </h4>
              <span className="text-[10px] text-slate-400">Editable buffer</span>
            </div>
            <textarea
              rows={12}
              value={resumeContent}
              onChange={(e) => setResumeContent(e.target.value)}
              className="w-full p-3 text-xs font-mono rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500 leading-relaxed"
            />
          </div>
        </div>

        {/* Right Col (7 cols): AI Analysis Dashboard */}
        <div className="lg:col-span-7 space-y-6">
          {/* Scanning Animation */}
          {isScanning && (
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-4 shadow-xl animate-pulse">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6 animate-spin" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Parsing Resume via Neural ATS Analyzer...
              </h3>
              <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-600 to-teal-500 rounded-full transition-all duration-300"
                  style={{ width: `${scanProgress}%` }}
                />
              </div>
              <p className="text-xs text-slate-400">Extracting entity triples, checking keyword density, measuring action verbs...</p>
            </div>
          )}

          {/* Analysis Report */}
          {hasScanned && !isScanning && (
            <div className="space-y-6">
              {/* Score Hero Banner */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Overall ATS Score</span>
                  <div className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 bg-clip-text text-transparent">
                    82 / 100
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Strong Technical Foundation • High Candidate Potential
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <button
                    onClick={handleDownloadOptimized}
                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Improved Resume</span>
                  </button>
                </div>
              </div>

              {/* Breakdown Bars */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Detailed Diagnostic Categories
                </h4>

                <div className="space-y-3.5">
                  {analysisCategories.map((cat, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{cat.name}</span>
                        <div className="flex items-center gap-2">
                          <span className={`font-bold ${cat.color}`}>{cat.status}</span>
                          <span className="text-slate-400 font-mono">({cat.score}%)</span>
                        </div>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            cat.score >= 85 ? 'bg-emerald-500' : cat.score >= 75 ? 'bg-indigo-600' : 'bg-amber-500'
                          }`}
                          style={{ width: `${cat.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Missing Keywords Box */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" /> High Priority Missing Keywords
                  </h4>
                  <span className="text-[10px] text-slate-400">+14% ATS Boost Available</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {missingKeywords.map((kw, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-800/40 text-xs space-y-0.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-amber-900 dark:text-amber-300">+{kw.keyword}</span>
                        <Badge variant="amber" size="sm">{kw.priority}</Badge>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">{kw.reason}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actionable AI Recommendations */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-500" /> AI Improvement Suggestions
                </h4>

                <div className="space-y-3">
                  {recommendations.map((rec, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-xs space-y-1"
                    >
                      <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 text-[10px] flex items-center justify-center font-bold">
                          {idx + 1}
                        </span>
                        "{rec.title}"
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 pl-6 leading-relaxed">
                        {rec.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
