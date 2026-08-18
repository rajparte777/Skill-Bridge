import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Building2,
  GraduationCap,
  TrendingUp,
  Award,
  FolderGit2,
  Users,
  Search,
  ArrowUpRight,
  Download,
  BarChart3,
  CheckCircle2,
  Briefcase
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { Badge } from '../components/common/Badge';

export const InstitutionDashboard = () => {
  const { institutionData, addToast } = useApp();
  const [tableSearch, setTableSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');

  const filteredStudents = institutionData.studentPerformanceList.filter(stu => {
    const matchesSearch = stu.name.toLowerCase().includes(tableSearch.toLowerCase()) ||
                          stu.skills.toLowerCase().includes(tableSearch.toLowerCase());
    const matchesDept = selectedDept === 'All' || stu.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-cyan-950 via-slate-900 to-indigo-950 text-white border border-cyan-800/40 shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="cyan" size="sm">
              <Building2 className="w-3.5 h-3.5" /> Higher Education Portal
            </Badge>
            <span className="text-xs text-slate-300">Cohort 2026 Analytics Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            {institutionData.institutionName} - Skill & Placement Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Monitor real-time cohort skill growth, assess department readiness, and benchmark student project outcomes against hiring partner demand.
          </p>
        </div>

        <button
          onClick={() => addToast({ title: 'Exporting Institutional Report', message: 'Generating Excel / CSV accreditation summary...', type: 'info' })}
          className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg transition-all flex items-center gap-2 shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Export Analytics Report</span>
        </button>
      </div>

      {/* 5 Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 font-medium">Total Students</span>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {institutionData.stats.totalStudents}
          </div>
          <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">
            {institutionData.stats.activeStudents} Active Builders
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 font-medium">Projects Built</span>
          <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
            {institutionData.stats.projectsCompleted}
          </div>
          <span className="text-[11px] text-emerald-500 font-semibold">+32 this month</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 font-medium">Average Skill Score</span>
          <div className="text-2xl font-black text-cyan-500 mt-1">
            {institutionData.stats.averageSkillScore}%
          </div>
          <span className="text-[11px] text-cyan-500 font-semibold">Above National Avg</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 font-medium">Students Placed</span>
          <div className="text-2xl font-black text-emerald-500 mt-1">
            {institutionData.stats.studentsPlaced}
          </div>
          <span className="text-[11px] text-emerald-500 font-semibold">
            {institutionData.stats.placementRate} Rate
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 font-medium">Hiring Partners</span>
          <div className="text-2xl font-black text-purple-500 mt-1">
            {institutionData.stats.hiringPartnersCount}
          </div>
          <span className="text-[11px] text-purple-500 font-semibold">Active Corporate Leads</span>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Chart (7 cols): Student Skill Growth Trends Over Time */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-indigo-500" />
                Student Skill Growth Trends (Monthly)
              </h3>
              <p className="text-xs text-slate-400">Average verified skill mastery level progression</p>
            </div>
            <Badge variant="primary" size="sm">+28% Growth</Badge>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={institutionData.skillGrowthTrends}>
                <defs>
                  <linearGradient id="colorJava" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCloud" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid #334155',
                    borderRadius: '12px',
                    fontSize: '12px'
                  }}
                />
                <Legend />
                <Area type="monotone" dataKey="java" name="Java & Spring" stroke="#6366f1" fillOpacity={1} fill="url(#colorJava)" strokeWidth={2} />
                <Area type="monotone" dataKey="cloud" name="AWS & Cloud" stroke="#06b6d4" fillOpacity={1} fill="url(#colorCloud)" strokeWidth={2} />
                <Area type="monotone" dataKey="python" name="Python & AI" stroke="#10b981" fillOpacity={0.2} fill="#10b981" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Chart (5 cols): Assessment Performance Distribution */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-500" />
                Assessment Performance
              </h3>
              <p className="text-xs text-slate-400">Score distribution of proctored tests</p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            {institutionData.assessmentPerformance.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{item.range}</span>
                  <span className="font-bold text-slate-900 dark:text-white">{item.students} Students</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(item.students / 1450) * 100 * 2.5}%`,
                      backgroundColor: item.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            💡 65.5% of students in the 2026 cohort have achieved "Proficient" or "Expert" status.
          </div>
        </div>
      </div>

      {/* Student Performance Table */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Student Skill & Placement Ledger
            </h3>
            <p className="text-xs text-slate-400">Live verified student portfolio tracker</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search students..."
                value={tableSearch}
                onChange={(e) => setTableSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none"
              />
            </div>

            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="px-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              <option value="All">All Departments</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Data Science & AI">Data Science & AI</option>
              <option value="Cloud Systems">Cloud Systems</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase font-semibold">
                <th className="py-3 px-3">Student Name</th>
                <th className="py-3 px-3">Department</th>
                <th className="py-3 px-3">Verified Skills</th>
                <th className="py-3 px-3 text-center">Projects</th>
                <th className="py-3 px-3 text-center">Assessment</th>
                <th className="py-3 px-3 text-center">Portfolio Score</th>
                <th className="py-3 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredStudents.map((stu) => (
                <tr key={stu.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="py-3.5 px-3 font-bold text-slate-900 dark:text-white">
                    {stu.name}
                  </td>
                  <td className="py-3.5 px-3 text-slate-500 dark:text-slate-400">
                    {stu.department}
                  </td>
                  <td className="py-3.5 px-3 text-indigo-600 dark:text-indigo-400 font-medium">
                    {stu.skills}
                  </td>
                  <td className="py-3.5 px-3 text-center font-semibold text-slate-800 dark:text-slate-200">
                    {stu.projects}
                  </td>
                  <td className="py-3.5 px-3 text-center font-bold text-emerald-500">
                    {stu.assessmentScore}
                  </td>
                  <td className="py-3.5 px-3 text-center font-bold text-cyan-500">
                    {stu.portfolioScore}
                  </td>
                  <td className="py-3.5 px-3">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                      stu.status.includes('Placed')
                        ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400'
                        : stu.status.includes('Shortlisted')
                        ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}>
                      {stu.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
