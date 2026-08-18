import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  currentUserStudent,
  mockRoadmaps,
  mockProjects,
  mockAssessments,
  mockMentors,
  mockJobs,
  mockRecruiterCandidates,
  mockInstitutionData,
  mockNotifications,
  mockSampleResumeText
} from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Navigation & Role
  const [currentRole, setCurrentRole] = useState('student'); // 'student' | 'recruiter' | 'institution' | 'mentor'
  const [currentView, setCurrentView] = useState('landing'); // 'landing' | 'login' | 'register' | 'forgot-password' | 'dashboard' ...
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Theme
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('skillbridge_theme');
    return saved || 'dark'; // Default to modern dark mode
  });

  useEffect(() => {
    localStorage.setItem('skillbridge_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Toast System
  const [toasts, setToasts] = useState([]);
  const addToast = (toast) => {
    const id = Date.now() + Math.random();
    const newToast = { id, type: 'success', duration: 4000, ...toast };
    setToasts(prev => [...prev, newToast]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, newToast.duration);
  };
  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // User & Skills state
  const [studentUser, setStudentUser] = useState(currentUserStudent);
  const [roadmaps, setRoadmaps] = useState(mockRoadmaps);
  const [selectedRoadmapId, setSelectedRoadmapId] = useState('java-developer');

  // Notifications
  const [notifications, setNotifications] = useState(mockNotifications);
  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const markNotificationAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    addToast({ title: 'Notifications Cleared', message: 'All notifications marked as read', type: 'info' });
  };

  // Projects State
  const [projects, setProjects] = useState(mockProjects);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const joinProject = (projectId, roleName) => {
    setProjects(prev => prev.map(proj => {
      if (proj.id === projectId) {
        return {
          ...proj,
          teamMembersCount: Math.min(proj.teamCapacity, proj.teamMembersCount + 1),
          isJoined: true
        };
      }
      return proj;
    }));
    addToast({
      title: 'Joined Project Team! 🎉',
      message: `You have successfully joined the team for "${projects.find(p => p.id === projectId)?.title || 'Project'}". Welcome aboard!`,
      type: 'success'
    });
  };

  const addProjectComment = (projectId, text) => {
    if (!text.trim()) return;
    const newComment = {
      id: `d-${Date.now()}`,
      author: `${studentUser.name} (You)`,
      time: 'Just now',
      text
    };
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return { ...p, discussions: [...p.discussions, newComment] };
      }
      return p;
    }));
    addToast({ title: 'Comment Posted', message: 'Your message was added to the project discussion.', type: 'info' });
  };

  const toggleProjectTask = (projectId, taskId) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        const updatedTasks = p.tasks.map(t => {
          if (t.id === taskId) {
            const nextStatus = t.status === 'done' ? 'todo' : 'done';
            return { ...t, status: nextStatus };
          }
          return t;
        });
        const completedCount = updatedTasks.filter(t => t.status === 'done').length;
        const newProgress = Math.round((completedCount / updatedTasks.length) * 100);
        return { ...p, tasks: updatedTasks, progress: newProgress };
      }
      return p;
    }));
  };

  // Assessments State
  const [assessments] = useState(mockAssessments);
  const [activeAssessment, setActiveAssessment] = useState(null); // Assessment object being taken
  const [assessmentResult, setAssessmentResult] = useState(null); // Result after completion

  const startAssessment = (assessmentId) => {
    const found = assessments.find(a => a.id === assessmentId);
    if (found) {
      setActiveAssessment(found);
      setAssessmentResult(null);
      setCurrentView('assessments');
    }
  };

  const finishAssessment = (result) => {
    setAssessmentResult(result);
    setActiveAssessment(null);
    if (result.score >= 70) {
      addToast({
        title: 'Assessment Passed! 🏆',
        message: `Score: ${result.score}/100. You earned the "${result.badgeAwarded}" verification badge.`,
        type: 'success'
      });
      // Boost student verified skills
      setStudentUser(prev => ({
        ...prev,
        stats: {
          ...prev.stats,
          assessmentsPassed: prev.stats.assessmentsPassed + 1,
          portfolioScore: Math.min(100, prev.stats.portfolioScore + 3)
        }
      }));
    } else {
      addToast({
        title: 'Assessment Completed',
        message: `Score: ${result.score}/100. Review AI recommendations to prepare for retry.`,
        type: 'warning'
      });
    }
  };

  // Mentors
  const [mentors] = useState(mockMentors);
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [bookedSessions, setBookedSessions] = useState([]);

  const bookMentorSession = (mentor, slot, topic) => {
    const session = {
      id: `ses-${Date.now()}`,
      mentorName: mentor.name,
      mentorAvatar: mentor.avatar,
      slot,
      topic: topic || 'General Career & Technical Guidance',
      status: 'Confirmed'
    };
    setBookedSessions(prev => [session, ...prev]);
    addToast({
      title: 'Mentorship Session Booked! 📅',
      message: `Confirmed with ${mentor.name} for ${slot}. Meeting invite sent to your email.`,
      type: 'success'
    });
  };

  // Jobs
  const [jobs, setJobs] = useState(mockJobs);
  const [appliedJobIds, setAppliedJobIds] = useState(['job-1']);

  const applyToJob = (jobId) => {
    if (appliedJobIds.includes(jobId)) {
      addToast({ title: 'Already Applied', message: 'You have already submitted an application for this role.', type: 'info' });
      return;
    }
    setAppliedJobIds(prev => [...prev, jobId]);
    addToast({
      title: 'Application Submitted! 🚀',
      message: `Your verified profile and resume were forwarded to ${jobs.find(j => j.id === jobId)?.company || 'the recruiter'}.`,
      type: 'success'
    });
  };

  // Roadmaps Complete Node
  const toggleRoadmapNode = (roadmapId, nodeId) => {
    setRoadmaps(prev => {
      const rm = prev[roadmapId];
      if (!rm) return prev;
      const updatedNodes = rm.nodes.map(n => {
        if (n.id === nodeId) {
          const isDone = n.status === 'completed';
          return {
            ...n,
            status: isDone ? 'in-progress' : 'completed',
            progress: isDone ? 50 : 100
          };
        }
        return n;
      });
      const completedCount = updatedNodes.filter(n => n.status === 'completed').length;
      const completionRate = Math.round((completedCount / updatedNodes.length) * 100);
      return {
        ...prev,
        [roadmapId]: {
          ...rm,
          nodes: updatedNodes,
          completionRate
        }
      };
    });
    addToast({ title: 'Roadmap Progress Updated', message: 'Milestone updated on your learning timeline.', type: 'info' });
  };

  // AI Assistant Chat state
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      id: 'msg-init',
      sender: 'ai',
      time: 'Just now',
      text: "👋 Hi Alex! I'm your **Skill Bridge AI Career Assistant**. How can I help boost your skills, optimize your resume, or prepare for job interviews today?",
      quickChips: [
        "What should I learn to become a Java Developer?",
        "Analyze my skill gaps for TechNova",
        "Suggest a real-world project to build",
        "How can I improve my ATS resume score?"
      ]
    }
  ]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  const sendAiMessage = (userText) => {
    if (!userText.trim()) return;
    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: userText
    };
    setAiMessages(prev => [...prev, userMsg]);
    setIsAiTyping(true);

    setTimeout(() => {
      let reply = '';
      const lower = userText.toLowerCase();

      if (lower.includes('java developer') || lower.includes('what should i learn')) {
        reply = `Based on your current skill profile (Java 90%, Spring Boot 75%), here is your optimal career roadmap to become a high-earning **Full-Stack Java Cloud Developer**:\n\n1. **Advanced Java & Concurrency**: Master thread pools, CompletableFuture & JVM internals.\n2. **Spring Boot 3 REST APIs**: Build secure microservices with Spring Security 6 & JPA.\n3. **Containerization with Docker**: Containerize your backend APIs with multi-stage builds.\n4. **Cloud Deployment (AWS)**: Deploy to AWS ECS Fargate and connect to RDS PostgreSQL.\n5. **Microservices & Kafka**: Implement asynchronous event-driven messaging.\n\nWould you like me to generate a tailored interactive roadmap or link you to our **E-Commerce Microservices** project?`;
      } else if (lower.includes('skill gap') || lower.includes('technova')) {
        reply = `🔍 **AI Skill Gap Analysis for TechNova Software Engineer Intern**:\n\n- **Matched Skills (87% Fit)**: Java ✓, Spring Boot ✓, REST APIs ✓, PostgreSQL ✓\n- **Missing Key Skills**: \n  • **Docker** (Priority: High — needed for containerized test suites)\n  • **AWS / Cloud Basics** (Priority: Medium — needed for staging CI/CD)\n\n⚡ **Quick Recommendation**: Taking the 30-minute Docker Fundamentals module in your roadmap will increase your ATS job match to **94%**!`;
      } else if (lower.includes('project') || lower.includes('build')) {
        reply = `💡 Here are 3 high-impact projects that recruiters love to see on student portfolios:\n\n1. **E-Commerce Microservices Platform** (Java, Spring Boot, Docker, Kafka) — *Open spots available on platform!*\n2. **AI Resume & ATS Parser** (Python, FastAPI, OpenAI, React)\n3. **Real-Time Collaborative Code & Chat App** (WebSocket, STOMP, Redis, React)\n\nHead over to the **Projects** tab to join an active team!`;
      } else if (lower.includes('ats') || lower.includes('resume')) {
        reply = `📄 **Top 3 Tips to Elevate Your Resume Score from 82 to 95+**:\n\n1. **Add Quantifiable Metrics**: Replace *"Built backend APIs"* with *"Engineered 12+ REST endpoints handling 500+ requests/sec with <50ms response latency"*.\n2. **Inject Missing Keywords**: Include *Docker, AWS ECS, CI/CD pipelines, JUnit 5, and Microservices* in your technical summary.\n3. **Highlight Verified Badges**: Link your verified Skill Bridge certificate to prove real coding competence.\n\nUse our **AI Resume Analyzer** tool in the sidebar to scan and download an optimized copy!`;
      } else {
        reply = `Great question! As your AI Career Mentor on Skill Bridge, I can help you evaluate technical architectures, prepare for mock technical interviews, find mentors at top tech companies, or recommend verified projects.\n\nWhat specific goal would you like to focus on next?`;
      }

      const aiReply = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: reply,
        quickChips: [
          "Show me Docker roadmap",
          "Open Project Collaboration",
          "Start Java Assessment",
          "Book Mentor Session"
        ]
      };
      setAiMessages(prev => [...prev, aiReply]);
      setIsAiTyping(false);
    }, 900);
  };

  // Helper to switch roles and jump to their primary dashboard
  const handleRoleChange = (newRole) => {
    setCurrentRole(newRole);
    if (newRole === 'student') {
      setCurrentView('dashboard');
    } else if (newRole === 'recruiter') {
      setCurrentView('recruiter-dashboard');
    } else if (newRole === 'institution') {
      setCurrentView('institution-dashboard');
    } else if (newRole === 'mentor') {
      setCurrentView('mentors');
    }
    addToast({
      title: `Switched Persona to ${newRole.toUpperCase()}`,
      message: `You are now viewing the platform from the ${newRole} perspective.`,
      type: 'info'
    });
  };

  const value = {
    currentRole,
    setCurrentRole: handleRoleChange,
    currentView,
    setCurrentView,
    sidebarCollapsed,
    setSidebarCollapsed,
    mobileMenuOpen,
    setMobileMenuOpen,
    theme,
    toggleTheme,
    toasts,
    addToast,
    removeToast,
    studentUser,
    setStudentUser,
    roadmaps,
    selectedRoadmapId,
    setSelectedRoadmapId,
    toggleRoadmapNode,
    projects,
    setProjects,
    selectedProjectId,
    setSelectedProjectId,
    joinProject,
    addProjectComment,
    toggleProjectTask,
    assessments,
    activeAssessment,
    startAssessment,
    finishAssessment,
    assessmentResult,
    setAssessmentResult,
    mentors,
    selectedMentor,
    setSelectedMentor,
    bookedSessions,
    bookMentorSession,
    jobs,
    appliedJobIds,
    applyToJob,
    recruiterCandidates: mockRecruiterCandidates,
    institutionData: mockInstitutionData,
    notifications,
    unreadNotificationsCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    isAiOpen,
    setIsAiOpen,
    aiMessages,
    isAiTyping,
    sendAiMessage,
    sampleResumeText: mockSampleResumeText
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
