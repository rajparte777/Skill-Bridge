// Comprehensive Mock Data for SKILL BRIDGE platform

export const currentUserStudent = {
  id: 'usr_student_01',
  name: 'Alex Johnson',
  email: 'alex.johnson@apextech.edu',
  role: 'student',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  headline: 'Computer Engineering Student & Aspiring Full Stack Cloud Engineer',
  college: 'Apex Institute of Technology',
  location: 'San Francisco, CA (Open to Remote / Relocation)',
  bio: 'Passionate about building scalable distributed backends and learning modern cloud native technologies. Actively collaborating on open-source projects and preparing for full-stack engineering roles.',
  stats: {
    skillsCompleted: 12,
    projectsCompleted: 5,
    assessmentsPassed: 8,
    portfolioScore: 82,
    globalRank: '#42 in Tech Cohort 2026',
    streakDays: 14,
    hoursLearned: 168
  },
  skills: [
    { name: 'Java', level: 90, verified: true, category: 'Backend', status: 'Mastered', badge: 'Expert' },
    { name: 'Spring Boot', level: 75, verified: true, category: 'Backend', status: 'Proficient', badge: 'Verified' },
    { name: 'JavaScript', level: 70, verified: true, category: 'Frontend', status: 'Proficient', badge: 'Verified' },
    { name: 'HTML / CSS', level: 85, verified: true, category: 'Frontend', status: 'Mastered', badge: 'Expert' },
    { name: 'SQL & PostgreSQL', level: 68, verified: true, category: 'Database', status: 'Proficient', badge: 'Verified' },
    { name: 'React', level: 50, verified: false, category: 'Frontend', status: 'In Progress', badge: 'Improving' },
    { name: 'Docker', level: 30, verified: false, category: 'DevOps', status: 'Learning', badge: 'Skill Gap' },
    { name: 'AWS', level: 20, verified: false, category: 'Cloud', status: 'Learning', badge: 'Skill Gap' },
    { name: 'Microservices', level: 25, verified: false, category: 'Architecture', status: 'Learning', badge: 'Skill Gap' }
  ],
  recommendedNextSteps: [
    {
      id: 'rec-1',
      title: 'Learn Docker Fundamentals',
      category: 'DevOps & Containers',
      impact: '+12% ATS Career Match',
      estimatedTime: '4 hours',
      actionType: 'roadmap',
      target: 'docker'
    },
    {
      id: 'rec-2',
      title: 'Build a Spring Boot REST API Project',
      category: 'Hands-on Project',
      impact: '+18% Portfolio Score',
      estimatedTime: '6 hours',
      actionType: 'project',
      target: 'proj-1'
    },
    {
      id: 'rec-3',
      title: 'Improve React & State Management',
      category: 'Frontend Engineering',
      impact: '+10% Full-Stack Fit',
      estimatedTime: '5 hours',
      actionType: 'assessment',
      target: 'asmt-2'
    },
    {
      id: 'rec-4',
      title: 'Practice Data Structures & System Design',
      category: 'Interview Prep',
      impact: '+15% Recruiter Visibility',
      estimatedTime: '8 hours',
      actionType: 'assessment',
      target: 'asmt-5'
    },
    {
      id: 'rec-5',
      title: 'Learn Cloud Deployment on AWS ECS/Lambda',
      category: 'Cloud Computing',
      impact: '+14% TechNova Job Match',
      estimatedTime: '7 hours',
      actionType: 'roadmap',
      target: 'aws'
    }
  ]
};

export const mockRoadmaps = {
  'java-developer': {
    id: 'java-developer',
    title: 'Full-Stack Java Cloud Developer',
    description: 'AI-tailored path designed to bridge Alex from core Java to enterprise microservices and cloud deployment on AWS.',
    targetRole: 'Junior / Mid Software Engineer',
    targetCompanyFit: 'TechNova, Amazon, Stripe',
    completionRate: 64,
    nodes: [
      {
        id: 'node-1',
        title: 'Java Fundamentals & OOP',
        status: 'completed',
        progress: 100,
        badge: 'Verified ✓',
        duration: '12 Hours',
        description: 'Object-Oriented Programming, Polymorphism, Collections Framework, Exception Handling, Streams & Lambdas.',
        resources: [
          { title: 'Oracle Java Core Masterclass', type: 'Course', duration: '4h 20m', url: '#' },
          { title: 'Java Collections In-Depth Guide', type: 'Interactive Doc', duration: '2h', url: '#' }
        ],
        tasks: ['Complete Java Streams Workshop', 'Pass Assessment Score > 80%']
      },
      {
        id: 'node-2',
        title: 'Advanced Java & Concurrency',
        status: 'completed',
        progress: 100,
        badge: 'Verified ✓',
        duration: '10 Hours',
        description: 'Multi-threading, ExecutorService, CompletableFuture, Memory Model, Garbage Collection tuning.',
        resources: [
          { title: 'Concurrency in Modern Java', type: 'Video', duration: '3h 15m', url: '#' },
          { title: 'JVM Internals Deep Dive', type: 'Article', duration: '1h 30m', url: '#' }
        ],
        tasks: ['Build Producer-Consumer Queue', 'Thread Safety Code Review']
      },
      {
        id: 'node-3',
        title: 'Spring Boot 3 & Data JPA',
        status: 'in-progress',
        progress: 75,
        badge: 'Current Focus',
        duration: '16 Hours',
        description: 'Dependency Injection, Spring Boot Starters, Spring Data JPA with Hibernate, PostgreSQL integration.',
        resources: [
          { title: 'Building Production REST APIs with Spring Boot 3', type: 'Course', duration: '6h', url: '#' },
          { title: 'Spring Security 6 with JWT', type: 'Tutorial', duration: '2h 45m', url: '#' }
        ],
        tasks: ['Implement JWT Authentication', 'Integrate Flyway DB Migrations']
      },
      {
        id: 'node-4',
        title: 'RESTful API Design & OpenAPI Spec',
        status: 'in-progress',
        progress: 55,
        badge: 'In Progress',
        duration: '8 Hours',
        description: 'REST architecture constraints, HTTP status codes, Swagger / OpenAPI 3.0 documentation, API versioning.',
        resources: [
          { title: 'Pragmatic RESTful API Guidelines', type: 'E-Book', duration: '2h', url: '#' },
          { title: 'Swagger UI and Postman Automation', type: 'Video', duration: '1h 45m', url: '#' }
        ],
        tasks: ['Write Swagger documentation for E-Commerce API', 'Implement Rate Limiting']
      },
      {
        id: 'node-5',
        title: 'Docker & Containerization',
        status: 'pending',
        progress: 30,
        badge: 'Critical Gap ⚠️',
        duration: '10 Hours',
        description: 'Dockerfiles, Multi-stage builds, Docker Compose for multi-container apps, Volume mapping and container networking.',
        resources: [
          { title: 'Docker for Java Developers from Scratch', type: 'Video Series', duration: '4h', url: '#' },
          { title: 'Optimizing Alpine Spring Boot Images', type: 'Guide', duration: '1h 15m', url: '#' }
        ],
        tasks: ['Dockerize Spring Boot + PostgreSQL app', 'Create Docker Compose dev environment']
      },
      {
        id: 'node-6',
        title: 'Cloud Deployment (AWS ECS & RDS)',
        status: 'pending',
        progress: 20,
        badge: 'High Value',
        duration: '14 Hours',
        description: 'Deploying containers to AWS Elastic Container Service (ECS Fargate), setting up RDS PostgreSQL, VPC, and IAM policies.',
        resources: [
          { title: 'AWS Cloud Practitioner & ECS Deployment', type: 'Hands-on Lab', duration: '5h', url: '#' },
          { title: 'CI/CD with GitHub Actions to AWS', type: 'Tutorial', duration: '2h', url: '#' }
        ],
        tasks: ['Deploy API to ECS Fargate', 'Set up HTTPS Domain with Route 53']
      },
      {
        id: 'node-7',
        title: 'Microservices & Event-Driven Architecture',
        status: 'pending',
        progress: 10,
        badge: 'Advanced Target',
        duration: '18 Hours',
        description: 'Service discovery (Eureka/Consul), API Gateway (Spring Cloud Gateway), Distributed tracing (Zipkin), Kafka message queues.',
        resources: [
          { title: 'Microservices with Spring Cloud & Apache Kafka', type: 'Project Course', duration: '8h', url: '#' },
          { title: 'Resilience4j Circuit Breaker Pattern', type: 'Guide', duration: '2h', url: '#' }
        ],
        tasks: ['Implement Saga Pattern', 'Configure Apache Kafka Event Publisher']
      }
    ]
  },
  'ai-fullstack': {
    id: 'ai-fullstack',
    title: 'AI-Powered Full Stack Engineer',
    description: 'Path focusing on combining React, Next.js, FastAPI, LangChain, Vector Databases, and LLM integrations.',
    targetRole: 'AI Application Engineer',
    targetCompanyFit: 'Apex AI, OpenAI, Cohere',
    completionRate: 40,
    nodes: [
      { id: 'ai-1', title: 'Python & FastAPI Fundamentals', status: 'completed', progress: 100, badge: 'Verified', duration: '10h', description: 'Async endpoints, Pydantic data validation, Dependency injection.' },
      { id: 'ai-2', title: 'React 18 & Modern Frontend', status: 'in-progress', progress: 60, badge: 'Active', duration: '14h', description: 'Hooks, Context, Tailwind, TanStack Query, Framer Motion.' },
      { id: 'ai-3', title: 'LangChain & Vector Embeddings', status: 'pending', progress: 25, badge: 'Upcoming', duration: '12h', description: 'RAG pipelines, Pinecone, ChromaDB, HuggingFace embeddings.' },
      { id: 'ai-4', title: 'Production LLM Deployment', status: 'pending', progress: 0, badge: 'Target', duration: '15h', description: 'Model quantization, vLLM, Docker deployment on GPU instances.' }
    ]
  }
};

export const mockProjects = [
  {
    id: 'proj-1',
    title: 'E-Commerce Microservices Platform',
    category: 'Full Stack & Cloud',
    description: 'A scalable, modular cloud-native e-commerce backend with product catalog, order management, Stripe payments, and Kafka event streaming.',
    technologies: ['Java', 'Spring Boot', 'React', 'MySQL', 'Docker', 'Kafka'],
    difficulty: 'Intermediate',
    duration: '3 Months',
    teamMembersCount: 4,
    teamCapacity: 6,
    mentor: {
      name: 'Priya Sharma',
      company: 'Amazon Senior Engineer',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      verifiedReview: 'Exceptional architectural structure with clean separation of concerns.'
    },
    githubRepo: 'https://github.com/skillbridge-org/ecommerce-microservices-demo',
    liveDemo: 'https://ecommerce-demo.skillbridge.dev',
    progress: 70,
    openRoles: [
      { role: 'DevOps & Docker Specialist', spots: 1, requiredSkills: ['Docker', 'AWS', 'GitHub Actions'] },
      { role: 'Frontend React UI Contributor', spots: 1, requiredSkills: ['React', 'Tailwind CSS', 'Redux Toolkit'] }
    ],
    tasks: [
      { id: 't-1', title: 'Implement JWT Auth & Role Security', status: 'done', assignee: 'Alex Johnson' },
      { id: 't-2', title: 'Order Service Kafka Producer', status: 'done', assignee: 'Maya Patel' },
      { id: 't-3', title: 'Docker Compose orchestration setup', status: 'in-progress', assignee: 'Alex Johnson' },
      { id: 't-4', title: 'Stripe webhook payment integration', status: 'in-progress', assignee: 'Liam Smith' },
      { id: 't-5', title: 'React checkout cart state caching', status: 'todo', assignee: 'Unassigned' }
    ],
    discussions: [
      { id: 'd-1', author: 'Priya Sharma (Mentor)', time: '2 hours ago', text: 'Great progress on the JWT filter chain Alex! Make sure to add unit tests for token expiration handling before merging.' },
      { id: 'd-2', author: 'Alex Johnson', time: '1 hour ago', text: 'Thank you Priya! Adding mock token tests with Mockito today.' }
    ]
  },
  {
    id: 'proj-2',
    title: 'AI Resume Analyzer & Job Matcher',
    category: 'AI & Data Engineering',
    description: 'Natural language processing platform that parses PDF/DOCX resumes, calculates ATS match score, and suggests tailored technical enhancements.',
    technologies: ['Python', 'FastAPI', 'OpenAI API', 'React', 'Tailwind CSS'],
    difficulty: 'Advanced',
    duration: '2 Months',
    teamMembersCount: 3,
    teamCapacity: 4,
    mentor: {
      name: 'David Chen',
      company: 'Google Staff ML Engineer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      verifiedReview: 'Solid NLP pipeline with high precision parsing heuristics.'
    },
    githubRepo: 'https://github.com/skillbridge-org/ai-resume-matcher',
    liveDemo: 'https://resume-ai.skillbridge.dev',
    progress: 85,
    openRoles: [
      { role: 'Prompt Engineer & Evaluation', spots: 1, requiredSkills: ['Python', 'LLMs', 'Benchmarking'] }
    ],
    tasks: [
      { id: 't-21', title: 'PDF text extractor with PyMuPDF', status: 'done', assignee: 'Elena Rostova' },
      { id: 't-22', title: 'ATS Scoring Algorithm v2', status: 'done', assignee: 'David Chen' },
      { id: 't-23', title: 'Interactive Resume Preview UI', status: 'in-progress', assignee: 'Alex Johnson' }
    ],
    discussions: [
      { id: 'd-21', author: 'David Chen (Mentor)', time: 'Yesterday', text: 'The keyword extraction accuracy reached 94% on tech resumes! Ready for staging deployment.' }
    ]
  },
  {
    id: 'proj-3',
    title: 'Real-Time Collaborative Code & Chat App',
    category: 'Full Stack & WebSockets',
    description: 'High concurrency web application featuring real-time pair programming, live terminal sync, syntax highlighting, and audio chat channels.',
    technologies: ['Java', 'Spring Boot', 'WebSocket', 'React', 'Monaco Editor', 'Redis'],
    difficulty: 'Intermediate',
    duration: '2.5 Months',
    teamMembersCount: 4,
    teamCapacity: 5,
    mentor: {
      name: 'Marcus Vance',
      company: 'Netflix Senior Distributed Systems Engineer',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      verifiedReview: 'Impressive low-latency socket handling and Redis pub/sub design.'
    },
    githubRepo: 'https://github.com/skillbridge-org/realtime-code-chat',
    liveDemo: 'https://codechat.skillbridge.dev',
    progress: 60,
    openRoles: [
      { role: 'WebRTC / Audio Streaming Developer', spots: 1, requiredSkills: ['WebRTC', 'JavaScript', 'Node.js'] }
    ],
    tasks: [
      { id: 't-31', title: 'STOMP over WebSocket protocol bridge', status: 'done', assignee: 'Alex Johnson' },
      { id: 't-32', title: 'Operational Transformation for code editor', status: 'in-progress', assignee: 'Marcus Vance' },
      { id: 't-33', title: 'Redis Pub/Sub room clustering', status: 'todo', assignee: 'Unassigned' }
    ],
    discussions: [
      { id: 'd-31', author: 'Marcus Vance', time: '3 days ago', text: 'Alex, the WebSocket reconnection heartbeat handler is working seamlessly across mobile and desktop.' }
    ]
  },
  {
    id: 'proj-4',
    title: 'Automated CI/CD DevOps Pipeline for Kubernetes',
    category: 'Cloud & Infrastructure',
    description: 'End-to-end GitOps pipeline using Terraform, GitHub Actions, Helm charts, Prometheus monitoring, and automated canary deployments on AWS EKS.',
    technologies: ['Terraform', 'Kubernetes', 'AWS EKS', 'GitHub Actions', 'Prometheus', 'Helm'],
    difficulty: 'Advanced',
    duration: '2 Months',
    teamMembersCount: 2,
    teamCapacity: 4,
    mentor: {
      name: 'Sarah Miller',
      company: 'CloudScale Principal DevOps Architect',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
      verifiedReview: 'Industry-grade GitOps automation adhering to strict security compliance.'
    },
    githubRepo: 'https://github.com/skillbridge-org/k8s-devops-pipeline',
    liveDemo: 'https://grafana-k8s.skillbridge.dev',
    progress: 45,
    openRoles: [
      { role: 'Cloud Security & IAM Lead', spots: 1, requiredSkills: ['Terraform', 'AWS IAM', 'Trivy'] },
      { role: 'Prometheus & Grafana Dashboard Engineer', spots: 1, requiredSkills: ['Prometheus', 'Grafana', 'Alertmanager'] }
    ],
    tasks: [
      { id: 't-41', title: 'Terraform AWS VPC and EKS cluster creation', status: 'done', assignee: 'Sarah Miller' },
      { id: 't-42', title: 'Helm chart template for Spring microservices', status: 'in-progress', assignee: 'Carlos Rivera' },
      { id: 't-43', title: 'GitHub Actions automated build matrix', status: 'todo', assignee: 'Unassigned' }
    ],
    discussions: [
      { id: 'd-41', author: 'Sarah Miller', time: '5 hours ago', text: 'We need someone to wire up Prometheus alerts to Discord webhooks next.' }
    ]
  }
];

export const mockAssessments = [
  {
    id: 'asmt-1',
    title: 'Java Fundamentals & OOP Diagnostic',
    category: 'Programming',
    durationMinutes: 30,
    questionsCount: 5,
    difficulty: 'Intermediate',
    passingScore: 70,
    badgeAwarded: 'Java Certified Professional',
    description: 'Verify your proficiency with Java syntax, object-oriented principles, Generics, Stream API, and multithreading.',
    questions: [
      {
        id: 'q1',
        question: 'Which of the following statements about Java memory management and the JVM Garbage Collector is correct?',
        options: [
          'Objects created on the stack are managed by the garbage collector.',
          'The Young Generation memory pool in the JVM Heap is divided into Eden space and two Survivor spaces (S0 and S1).',
          'Calling System.gc() immediately forces the JVM to clear all unreferenced memory before executing the next line.',
          'Primitive data types declared inside methods are always allocated in the Metaspace.'
        ],
        correctIndex: 1,
        explanation: 'In the JVM Heap, the Young Generation is divided into Eden and two Survivor spaces (S0/S1). Minor GC collects short-lived objects from Eden and moves survivors between S0 and S1 before promoting to Old Gen.'
      },
      {
        id: 'q2',
        question: 'What is the outcome of compiling and running a class where a static method attempts to call an instance method directly without an instantiated object?',
        options: [
          'Compiles cleanly and resolves at runtime via dynamic dispatch',
          'Compilation error: non-static method cannot be referenced from a static context',
          'Runtime NullPointerException is thrown',
          'The static method executes in isolation with default parameter values'
        ],
        correctIndex: 1,
        explanation: 'Static methods belong to the class rather than an instance, so they do not have access to the `this` context required by non-static instance methods.'
      },
      {
        id: 'q3',
        question: 'In Java 8+ Streams, which of the following is considered a terminal operation?',
        options: [
          'filter(Predicate<T>)',
          'map(Function<T, R>)',
          'collect(Collector<T, A, R>)',
          'peek(Consumer<T>)'
        ],
        correctIndex: 2,
        explanation: '`collect()` is a terminal operation that triggers evaluation of the stream pipeline and accumulates the results into a collection or summary value.'
      },
      {
        id: 'q4',
        question: 'Which interface in the Java Collections Framework guarantees that elements are maintained in ascending key order?',
        options: [
          'HashMap',
          'SortedMap / TreeMap',
          'LinkedHashMap',
          'HashSet'
        ],
        correctIndex: 1,
        explanation: '`SortedMap` (and its concrete implementation `TreeMap`) guarantees ascending key order according to natural ordering or a provided `Comparator`.'
      },
      {
        id: 'q5',
        question: 'How does Spring Boot realize automatic dependency injection when using `@Autowired` on a constructor?',
        options: [
          'It compiles byte code into C++ binaries',
          'It inspects the ApplicationContext bean definitions, resolves required beans by type, and injects them during instantiation',
          'It starts a background thread that polls for missing classes',
          'It requires explicit XML bean tags in spring.xml'
        ],
        correctIndex: 1,
        explanation: 'Spring Framework ApplicationContext uses reflection and IoC container registries to resolve bean dependencies by type and inject them into constructor arguments at bean creation.'
      }
    ]
  },
  {
    id: 'asmt-2',
    title: 'Modern React 18 & Frontend Architecture',
    category: 'Web Development',
    durationMinutes: 25,
    questionsCount: 5,
    difficulty: 'Intermediate',
    passingScore: 75,
    badgeAwarded: 'React Frontend Verified',
    description: 'Test your understanding of React Hooks, Concurrent Mode, Virtual DOM reconciliation, Context API, and state optimization.',
    questions: [
      {
        id: 'rq1',
        question: 'What is the primary benefit of React 18 Concurrent Rendering with `useTransition`?',
        options: [
          'It runs code directly in WebAssembly',
          'It marks state updates as non-urgent transitions, keeping the user interface responsive during heavy computational renders',
          'It automatically replaces Redux Toolkit with global variables',
          'It eliminates the need for CSS preprocessors'
        ],
        correctIndex: 1,
        explanation: '`useTransition` lets you mark updates as non-urgent transitions so React can interrupt the rendering to prioritize urgent user interactions like typing.'
      },
      {
        id: 'rq2',
        question: 'When should you use the `useCallback` hook in React?',
        options: [
          'Every single function declared in any component must be wrapped in useCallback for speed',
          'To memoize callback function references passed to optimized child components to prevent unnecessary re-renders',
          'To trigger side effects when a prop changes',
          'To fetch data from backend servers without promises'
        ],
        correctIndex: 1,
        explanation: '`useCallback` caches a function definition between renders to maintain referential equality when passed to memoized children or hook dependency arrays.'
      },
      {
        id: 'rq3',
        question: 'How does the Virtual DOM Reconciliation algorithm optimize DOM updates?',
        options: [
          'By destroying the entire real DOM tree and rebuilding it from scratch on every state update',
          'By generating a lightweight tree representation in memory, diffing it with the previous snapshot, and applying batch minimal mutations to the browser DOM',
          'By asking the browser rendering engine to bypass CSSOM calculation',
          'By executing JavaScript inside Web Workers exclusively'
        ],
        correctIndex: 1,
        explanation: 'React compares the new virtual DOM with the previous snapshot (diffing) and calculates the minimal set of real DOM operations required.'
      },
      {
        id: 'rq4',
        question: 'What rule must be followed when using React Hooks?',
        options: [
          'Hooks must only be called at the top level of React function components or custom hooks, never inside loops, conditions, or nested functions',
          'Hooks must be declared as asynchronous arrow functions',
          'Hooks can only be called inside class components',
          'Hooks must always return an array with at least 3 elements'
        ],
        correctIndex: 0,
        explanation: 'Hooks must always be called at the top level to guarantee that hooks are called in the exact same order on every render.'
      },
      {
        id: 'rq5',
        question: 'What is the purpose of React `useMemo`?',
        options: [
          'To cache the result of an expensive calculation between renders unless dependencies change',
          'To define global CSS styles in JavaScript',
          'To create a new browser tab',
          'To persist state in local storage permanently'
        ],
        correctIndex: 0,
        explanation: '`useMemo` caches the calculated return value of a pure function so it only re-computes when one of its specified dependencies changes.'
      }
    ]
  },
  {
    id: 'asmt-3',
    title: 'Cloud Computing & AWS Architecture',
    category: 'Cloud Computing',
    durationMinutes: 30,
    questionsCount: 5,
    difficulty: 'Advanced',
    passingScore: 70,
    badgeAwarded: 'AWS Cloud Architecture Ready',
    description: 'Validate your knowledge on AWS Core Services (EC2, ECS, S3, RDS, Lambda), VPC Networking, IAM Security, and Cost Optimization.',
    questions: [
      {
        id: 'cq1',
        question: 'What is the primary difference between AWS ECS Fargate and AWS ECS EC2 launch types?',
        options: [
          'Fargate is serverless where AWS manages the underlying container compute instances, whereas EC2 launch type requires you to manage cluster server instances and patching.',
          'EC2 cannot run Docker containers while Fargate only runs Kubernetes.',
          'Fargate has a limit of 1 container per AWS account.',
          'EC2 is only for Windows while Fargate is only for macOS.'
        ],
        correctIndex: 0,
        explanation: 'With AWS Fargate serverless compute engine, you do not provision or manage EC2 instances for container execution.'
      },
      {
        id: 'cq2',
        question: 'Which AWS service is designed for storing relational transactional data with automated multi-AZ replication and automated backups?',
        options: [
          'Amazon DynamoDB',
          'Amazon Relational Database Service (Amazon RDS)',
          'Amazon S3 Glacier',
          'Amazon Simple Queue Service (SQS)'
        ],
        correctIndex: 1,
        explanation: 'Amazon RDS manages PostgreSQL, MySQL, MariaDB, Oracle, and SQL Server with automated backups, multi-AZ failover, and scaling.'
      },
      {
        id: 'cq3',
        question: 'What constitutes the principle of least privilege in AWS IAM?',
        options: [
          'Granting AdministratorAccess to all developers for convenience',
          'Granting only the minimal permissions required to perform a designated job task and nothing more',
          'Allowing all public users read access to all S3 buckets',
          'Using the root account credentials for day-to-day CI/CD automation'
        ],
        correctIndex: 1,
        explanation: 'Principle of least privilege ensures IAM users, roles, and services only receive the minimum necessary permissions to complete their required tasks.'
      },
      {
        id: 'cq4',
        question: 'Which component in an AWS VPC enables instances in a private subnet to initiate outbound internet traffic while blocking inbound connections from the internet?',
        options: [
          'Internet Gateway (IGW)',
          'NAT Gateway (Network Address Translation)',
          'VPC Peering Connection',
          'Amazon CloudFront Distribution'
        ],
        correctIndex: 1,
        explanation: 'A NAT Gateway in a public subnet allows private subnet instances to access the internet (e.g. for package updates) while preventing unsolicited incoming internet connections.'
      },
      {
        id: 'cq5',
        question: 'What is an advantage of deploying an application behind an AWS Application Load Balancer (ALB)?',
        options: [
          'Path-based routing, health checks, SSL termination, and automatic distribution of HTTP/HTTPS traffic across multiple targets',
          'It replaces the database layer completely',
          'It guarantees zero internet latency globally',
          'It provides free unlimited compute bandwidth'
        ],
        correctIndex: 0,
        explanation: 'ALBs operate at Layer 7 (Application layer) and support path/host-based routing, automatic health checks, TLS termination, and auto-scaling integration.'
      }
    ]
  },
  {
    id: 'asmt-4',
    title: 'AI / Machine Learning Engineering Fundamentals',
    category: 'AI / Machine Learning',
    durationMinutes: 30,
    questionsCount: 5,
    difficulty: 'Intermediate',
    passingScore: 70,
    badgeAwarded: 'AI/ML Engineering Certified',
    description: 'Evaluate your grasp on Machine Learning algorithms, Vector embeddings, RAG architectures, model evaluation metrics, and PyTorch.',
    questions: [
      {
        id: 'mq1',
        question: 'In Retrieval-Augmented Generation (RAG) systems, what is the role of a Vector Database?',
        options: [
          'To compile Python code into bytecode',
          'To store high-dimensional embeddings of knowledge documents and perform fast semantic cosine/Euclidean similarity searches to supply context to the LLM',
          'To replace the transformer attention layer completely',
          'To encrypt user passwords using SHA-256'
        ],
        correctIndex: 1,
        explanation: 'Vector databases index dense vector embeddings generated by embedding models to perform approximate nearest neighbor (ANN) retrieval of relevant context.'
      },
      {
        id: 'mq2',
        question: 'Which metric is best suited for evaluating a machine learning classifier on an imbalanced dataset where identifying false negatives is critical (e.g., medical diagnoses)?',
        options: [
          'Accuracy',
          'Recall (Sensitivity)',
          'Mean Squared Error (MSE)',
          'Silhouette Score'
        ],
        correctIndex: 1,
        explanation: 'Recall measures the proportion of actual positives that were correctly identified (TP / (TP + FN)), minimizing dangerous false negatives.'
      },
      {
        id: 'mq3',
        question: 'What is the purpose of Temperature in LLM sampling generation?',
        options: [
          'To control the thermal heat dissipation of the GPU',
          'To scale the logits distribution before softmax: lower values produce more deterministic/focused output, higher values increase randomness/creativity',
          'To set the maximum token context length',
          'To automatically translate English to Spanish'
        ],
        correctIndex: 1,
        explanation: 'Temperature divides the logits before softmax. Low temperatures (e.g. 0.2) make the model more deterministic; higher values (e.g. 0.8) broaden probability distributions.'
      },
      {
        id: 'mq4',
        question: 'What prevents overfitting in Deep Neural Networks?',
        options: [
          'Dropout layers, L1/L2 regularization, early stopping, and data augmentation',
          'Training on the test set repeatedly',
          'Increasing model parameters to infinity without data',
          'Removing all activation functions'
        ],
        correctIndex: 0,
        explanation: 'Regularization techniques like Dropout, weight decay (L2), early stopping, and data augmentation prevent deep models from memorizing training noise.'
      },
      {
        id: 'mq5',
        question: 'What is the self-attention mechanism in the Transformer architecture?',
        options: [
          'A mechanism that calculates relationship weights (Query, Key, Value) between every word/token in a sequence and all other tokens in that same sequence',
          'A hardware memory bus for Nvidia tensor cores',
          'A rule-based spellchecker',
          'An algorithm for clustering unlabelled data points'
        ],
        correctIndex: 0,
        explanation: 'Self-attention computes dynamic attention scores using Q, K, V matrices to capture contextual relationships across arbitrary token distances in parallel.'
      }
    ]
  },
  {
    id: 'asmt-5',
    title: 'System Design & Scalable REST Architecture',
    category: 'Database',
    durationMinutes: 30,
    questionsCount: 5,
    difficulty: 'Advanced',
    passingScore: 70,
    badgeAwarded: 'System Design Associate',
    description: 'Assess capability in designing high-throughput distributed systems, caching strategies, database sharding, and CAP theorem.',
    questions: [
      {
        id: 'sq1',
        question: 'According to the CAP Theorem, in the presence of a network partition (P), a distributed system must choose between:',
        options: [
          'Consistency (C) and Availability (A)',
          'Cost and Performance',
          'Speed and Storage',
          'Security and Redundancy'
        ],
        correctIndex: 0,
        explanation: 'The CAP theorem states that under network partitions, a distributed system can either prioritize Consistency (returning errors rather than stale data) or Availability (returning stale data to stay accessible).'
      },
      {
        id: 'sq2',
        question: 'What is the primary objective of implementing a Redis cache using the Cache-Aside (Lazy Loading) pattern?',
        options: [
          'Application first queries Redis; if a cache miss occurs, it reads from the DB, stores the result in Redis with a TTL, and returns it to the client',
          'Redis writes all data to tape backup every second',
          'It replaces SQL databases for ACID transactional banking',
          'It encodes REST payloads into XML'
        ],
        correctIndex: 0,
        explanation: 'In Cache-Aside, the application code manages reading from cache on hits, or fetching from DB and populating the cache on misses.'
      },
      {
        id: 'sq3',
        question: 'What is Database Sharding?',
        options: [
          'Deleting old rows after 30 days',
          'Horizontal partitioning of database rows across multiple independent physical database instances based on a shard key',
          'Encrypting table columns with AES-256',
          'Converting relational tables into CSV files'
        ],
        correctIndex: 1,
        explanation: 'Database sharding splits massive datasets horizontally across multiple database nodes based on a partition hash or range of a shard key.'
      },
      {
        id: 'sq4',
        question: 'Why are Idempotent REST API endpoints critical for reliable distributed payments?',
        options: [
          'So that retrying a network-dropped request with the same Idempotency-Key does not result in duplicate charges or duplicate resource creation',
          'Because HTTP protocols require all requests to execute under 1 millisecond',
          'They compress data by 90%',
          'They disable SSL encryption for faster parsing'
        ],
        correctIndex: 0,
        explanation: 'Idempotency guarantees that identical repeated requests produce the same side effect as a single request, preventing double-billing during network retries.'
      },
      {
        id: 'sq5',
        question: 'Which rate-limiting algorithm uses a fixed capacity bucket that refills at a constant rate over time?',
        options: [
          'Token Bucket algorithm',
          'Linear Regression algorithm',
          'Dijkstra Shortest Path',
          'Bubble Sort algorithm'
        ],
        correctIndex: 0,
        explanation: 'The Token Bucket algorithm accumulates tokens at a steady rate up to capacity; each incoming request consumes a token, allowing controlled bursts while capping average throughput.'
      }
    ]
  },
  {
    id: 'asmt-6',
    title: 'Professional Communication & Team Collaboration',
    category: 'Soft Skills',
    durationMinutes: 20,
    questionsCount: 5,
    difficulty: 'Beginner',
    passingScore: 80,
    badgeAwarded: 'Collaborative Engineering Champion',
    description: 'Examine effective code review feedback, cross-functional stakeholder communication, agile sprint hygiene, and technical documentation.',
    questions: [
      {
        id: 'ss1',
        question: 'When conducting a peer code review on a pull request, what is the best practice for providing constructive feedback?',
        options: [
          'Comment "This is wrong, rewrite it completely" without context',
          'Explain the reasoning behind your suggestion, reference style guides or performance benchmarks, frame feedback around the code rather than the person, and suggest actionable alternatives',
          'Approve without reading to avoid hurting feelings',
          'Directly message the engineer\'s manager about minor typos'
        ],
        correctIndex: 1,
        explanation: 'Constructive code reviews focus objectively on the code quality, explain the "why", offer solutions, and foster a psychologically safe learning culture.'
      },
      {
        id: 'ss2',
        question: 'During a sprint retrospective, a team member mentions that backend API changes repeatedly broke frontend builds. What is the most constructive team action?',
        options: [
          'Blame the backend team publicly in chat',
          'Propose introducing OpenAPI contract testing and automated CI validation checks before merging backend PRs',
          'Cancel all upcoming sprint releases',
          'Stop writing frontend automated tests'
        ],
        correctIndex: 1,
        explanation: 'Proactive engineering teams institute automated contract testing (e.g. OpenAPI/Pact) and CI checks to eliminate systemic communication blindspots.'
      },
      {
        id: 'ss3',
        question: 'What is the primary role of a Daily Standup in Agile Scrum?',
        options: [
          'A 60-minute in-depth architectural design meeting',
          'A concise 10-15 minute sync on what was accomplished, what is planned today, and identifying blockers',
          'A performance review meeting with HR',
          'A coding session done in silence'
        ],
        correctIndex: 1,
        explanation: 'Daily standups keep the team aligned on sprint goals, uncover immediate blockers, and maintain short feedback loops.'
      },
      {
        id: 'ss4',
        question: 'When communicating a technical delay to non-technical stakeholders, what is the most effective approach?',
        options: [
          'Send raw stack traces and blame third-party dependencies',
          'Explain the business impact clearly, outline what was discovered, provide revised timeline estimates with options or tradeoffs, and summarize mitigation steps',
          'Ignore stakeholder messages until the problem is solved',
          'Promise an unrealistic 5-minute fix without verification'
        ],
        correctIndex: 1,
        explanation: 'Clear business communication translates technical problems into risks, tradeoffs, and concrete revised delivery timelines.'
      },
      {
        id: 'ss5',
        question: 'What makes a software design document (RFC) effective?',
        options: [
          'Writing 100 pages of unstructured stream of consciousness',
          'Clearly stating the problem context, functional requirements, proposed architecture, alternatives considered, security implications, and rollout plan',
          'Skipping architecture diagrams entirely',
          'Keeping the document secret from the rest of the engineering team'
        ],
        correctIndex: 1,
        explanation: 'RFCs / Design Docs articulate the problem, propose a structured solution, address edge cases and alternatives, and build early team consensus.'
      }
    ]
  }
];

export const mockMentors = [
  {
    id: 'men-1',
    name: 'Priya Sharma',
    role: 'Senior Distributed Systems Engineer',
    company: 'Amazon Web Services',
    companyLogo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg',
    yearsExperience: 10,
    rating: 4.9,
    reviewsCount: 84,
    menteesCount: 142,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
    location: 'Seattle, WA (Remote Mentor)',
    skills: ['Java', 'Spring Boot', 'AWS ECS', 'Distributed Systems', 'Kafka', 'System Design'],
    hourlyRate: '$0 / Free for Student Cohorts',
    about: 'Senior engineer at AWS with 10+ years architecting high-throughput distributed microservices. Passionate about helping university students transition from classroom theory to writing rock-solid enterprise backend software.',
    experience: [
      { role: 'Senior Software Engineer', company: 'AWS Core Services', period: '2021 - Present', description: 'Leading distributed control planes handling 500k+ TPS across multi-region clusters.' },
      { role: 'Software Development Engineer II', company: 'Amazon', period: '2017 - 2021', description: 'Built automated fulfillment microservices with Spring Boot and AWS DynamoDB.' }
    ],
    reviews: [
      { name: 'Alex Johnson', date: '2 weeks ago', rating: 5, comment: 'Priya’s code review on my Spring Boot project was a game changer! She pointed out concurrency pitfalls I had never noticed in school.' },
      { name: 'Liam Smith', date: '1 month ago', rating: 5, comment: 'Super clear explanation of distributed transactions and Kafka partitioned topics. Highly recommended!' }
    ],
    availability: ['Tomorrow at 3:00 PM PST', 'Thursday at 11:00 AM PST', 'Saturday at 10:00 AM PST']
  },
  {
    id: 'men-2',
    name: 'David Chen',
    role: 'Staff Machine Learning Engineer',
    company: 'Google DeepMind',
    companyLogo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg',
    yearsExperience: 12,
    rating: 5.0,
    reviewsCount: 96,
    menteesCount: 198,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    location: 'Mountain View, CA',
    skills: ['Python', 'PyTorch', 'Large Language Models', 'Vector Search', 'AI Ethics', 'FastAPI'],
    hourlyRate: '$0 / Open Office Hours',
    about: 'Staff ML Engineer working on foundation models and generative AI systems. I guide students on practical NLP, deploying RAG pipelines, and preparing for AI engineering interviews.',
    experience: [
      { role: 'Staff ML Engineer', company: 'Google', period: '2020 - Present', description: 'Architecting multimodal LLM evaluation benchmarks and fine-tuning pipelines.' },
      { role: 'Senior Research Engineer', company: 'Baidu AI Lab', period: '2015 - 2020', description: 'Developed neural machine translation models.' }
    ],
    reviews: [
      { name: 'Maya Patel', date: '1 week ago', rating: 5, comment: 'David helped me refine my AI Resume Analyzer architecture and gave me brilliant ideas on vector retrieval!' }
    ],
    availability: ['Wednesday at 4:00 PM PST', 'Friday at 2:00 PM PST', 'Sunday at 1:00 PM PST']
  },
  {
    id: 'men-3',
    name: 'Sarah Miller',
    role: 'Principal Cloud & DevOps Architect',
    company: 'CloudScale Technologies',
    companyLogo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg',
    yearsExperience: 14,
    rating: 4.95,
    reviewsCount: 112,
    menteesCount: 220,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80',
    location: 'Austin, TX',
    skills: ['Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'AWS', 'Site Reliability'],
    hourlyRate: '$0 / Community Sponsored',
    about: 'Kubernetes contributor and cloud architect. I love helping junior engineers demystify containers, infrastructure-as-code, and resilient continuous deployment systems.',
    experience: [
      { role: 'Principal Architect', company: 'CloudScale', period: '2019 - Present', description: 'Designed enterprise zero-trust Kubernetes platforms.' }
    ],
    reviews: [
      { name: 'Carlos Rivera', date: '3 weeks ago', rating: 5, comment: 'Sarah transformed my understanding of Helm charts and container networking in just 45 minutes.' }
    ],
    availability: ['Tuesday at 1:00 PM CST', 'Thursday at 4:30 PM CST', 'Saturday at 11:30 AM CST']
  },
  {
    id: 'men-4',
    name: 'Marcus Vance',
    role: 'Senior Full Stack & Systems Engineer',
    company: 'Netflix',
    companyLogo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    yearsExperience: 9,
    rating: 4.88,
    reviewsCount: 71,
    menteesCount: 115,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    location: 'Los Gatos, CA',
    skills: ['React', 'Node.js', 'WebSockets', 'Redis', 'TypeScript', 'GraphQL'],
    hourlyRate: '$0 / Skill Bridge Mentor',
    about: 'Full-stack specialist obsessed with high-performance user interfaces and real-time backend streaming protocols.',
    experience: [
      { role: 'Senior Software Engineer', company: 'Netflix', period: '2022 - Present', description: 'Building real-time media ingestion and collaborative studio tools.' }
    ],
    reviews: [
      { name: 'Alex Johnson', date: '1 month ago', rating: 5, comment: 'Marcus helped our team debug a complex STOMP WebSocket race condition in 20 minutes flat!' }
    ],
    availability: ['Monday at 5:00 PM PST', 'Wednesday at 6:00 PM PST']
  }
];

export const mockJobs = [
  {
    id: 'job-1',
    title: 'Software Engineer Intern (Cloud & Backend)',
    company: 'TechNova Solutions',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80',
    location: 'Mumbai / Hybrid (Open to Global Relocation)',
    type: 'Internship (Summer 2026)',
    salary: '₹45,000 - ₹65,000 / month ($2,500 stipend equiv.)',
    experienceLevel: 'Entry Level / Students',
    aiMatchScore: 87,
    matchedSkills: ['Java', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'HTML / CSS'],
    recommendedSkills: ['Docker', 'AWS'],
    description: 'TechNova is looking for a driven Backend Engineering Intern to contribute to our high-throughput commerce APIs. You will collaborate with senior architects to write clean Spring Boot services, write integration tests, and optimize PostgreSQL queries.',
    responsibilities: [
      'Build robust REST endpoints using Spring Boot and Java 21',
      'Optimize database queries and schema indices in PostgreSQL',
      'Write comprehensive unit and integration tests with JUnit & Mockito',
      'Collaborate with React frontend engineers on contract schemas'
    ],
    perks: ['PPO Opportunity based on performance', 'Mentorship from Ex-FAANG Leads', 'Flexible working hours', 'Tech equipment allowance'],
    postedDate: '2 days ago',
    applicantsCount: 28,
    status: 'open'
  },
  {
    id: 'job-2',
    title: 'Junior Full Stack Developer',
    company: 'ByteWave Labs',
    companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&auto=format&fit=crop&q=80',
    location: 'San Francisco, CA (Remote)',
    type: 'Full-time',
    salary: '$85,000 - $110,000 / year',
    experienceLevel: '0-2 Years',
    aiMatchScore: 78,
    matchedSkills: ['Java', 'JavaScript', 'HTML / CSS', 'Spring Boot'],
    recommendedSkills: ['React', 'Docker', 'TypeScript'],
    description: 'Join our fast-growing collaborative platform team building real-time developer productivity software. You will ship features from React frontends down to distributed microservices.',
    responsibilities: [
      'Develop interactive web interfaces using modern React and TypeScript',
      'Maintain backend REST and WebSocket services in Java and Node.js',
      'Participate in agile sprints, peer code reviews, and architectural RFCs'
    ],
    perks: ['100% Remote flexibility', 'Health & Dental coverage', '$2,000 Annual Learning Budget', 'Stock Options (ESOPs)'],
    postedDate: 'Just now',
    applicantsCount: 14,
    status: 'open'
  },
  {
    id: 'job-3',
    title: 'AI & Data Engineering Intern',
    company: 'Apex AI Technologies',
    companyLogo: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=100&auto=format&fit=crop&q=80',
    location: 'Bangalore / Remote',
    type: 'Internship (6 Months)',
    salary: '₹50,000 - ₹75,000 / month',
    experienceLevel: 'Entry Level',
    aiMatchScore: 65,
    matchedSkills: ['JavaScript', 'HTML / CSS'],
    recommendedSkills: ['Python', 'Vector DBs', 'FastAPI', 'LangChain'],
    description: 'Work with our applied AI research team to construct automated document parsing pipelines, benchmark LLM models, and build RAG evaluation dashboards.',
    responsibilities: [
      'Create data preprocessing scripts using Python and Pandas',
      'Build API connectors for OpenAI, Claude, and open-source models',
      'Evaluate model hallucination rates and accuracy benchmarks'
    ],
    perks: ['Direct mentorship from AI Researchers', 'Access to high-end GPU compute clusters', 'Conference attendance sponsorship'],
    postedDate: '3 days ago',
    applicantsCount: 45,
    status: 'open'
  },
  {
    id: 'job-4',
    title: 'Cloud Infrastructure & SRE Intern',
    company: 'CloudScale Technologies',
    companyLogo: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=100&auto=format&fit=crop&q=80',
    location: 'Austin, TX / Hybrid',
    type: 'Internship',
    salary: '$35 / hour',
    experienceLevel: 'Entry Level',
    aiMatchScore: 52,
    matchedSkills: ['Java', 'Linux'],
    recommendedSkills: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
    description: 'Learn the inner workings of multi-tenant cloud infrastructure. You will write Terraform scripts, configure Prometheus monitoring dashboards, and assist in automating deployment pipelines.',
    responsibilities: [
      'Assist in managing AWS ECS and EKS clusters',
      'Build CI/CD pipelines in GitHub Actions',
      'Monitor application latency metrics and write post-mortems'
    ],
    perks: ['AWS Certification exam fee coverage', 'MacBook Pro provided', 'Housing stipend for in-person hybrid'],
    postedDate: '5 days ago',
    applicantsCount: 19,
    status: 'open'
  }
];

export const mockRecruiterCandidates = [
  {
    id: 'cand-1',
    name: 'Alex Johnson',
    role: 'Computer Engineering Student (2026)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    college: 'Apex Institute of Technology',
    location: 'San Francisco, CA',
    skills: ['Java', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'JavaScript', 'HTML/CSS'],
    verifiedSkillsCount: 5,
    projectsCompleted: 5,
    assessmentScore: 85,
    aiMatchScore: 92,
    targetMatchRole: 'Software Engineer Intern @ TechNova',
    status: 'Available',
    topProject: 'E-Commerce Microservices Platform',
    verifiedBadge: 'Top 5% Cohort',
    resumeUrl: '#'
  },
  {
    id: 'cand-2',
    name: 'Maya Patel',
    role: 'Full Stack & AI Specialist',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    college: 'National Institute of Tech',
    location: 'Mumbai, India',
    skills: ['Python', 'FastAPI', 'React', 'Tailwind CSS', 'LangChain', 'Docker'],
    verifiedSkillsCount: 6,
    projectsCompleted: 4,
    assessmentScore: 91,
    aiMatchScore: 89,
    targetMatchRole: 'AI & Full Stack Engineer',
    status: 'Interviewing',
    topProject: 'AI Resume Analyzer & Job Matcher',
    verifiedBadge: 'AI Specialist',
    resumeUrl: '#'
  },
  {
    id: 'cand-3',
    name: 'Liam Smith',
    role: 'Backend & Systems Engineer',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    college: 'University of Washington',
    location: 'Seattle, WA',
    skills: ['Java', 'Go', 'Kubernetes', 'Docker', 'Redis', 'Kafka'],
    verifiedSkillsCount: 7,
    projectsCompleted: 6,
    assessmentScore: 88,
    aiMatchScore: 86,
    targetMatchRole: 'Distributed Systems Intern',
    status: 'Available',
    topProject: 'High-Concurrency Event Bus',
    verifiedBadge: 'Systems Master',
    resumeUrl: '#'
  },
  {
    id: 'cand-4',
    name: 'Emily Zhang',
    role: 'Frontend UI/UX Engineer',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    college: 'UC Berkeley',
    location: 'San Jose, CA',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Figma', 'GraphQL'],
    verifiedSkillsCount: 5,
    projectsCompleted: 7,
    assessmentScore: 94,
    aiMatchScore: 84,
    targetMatchRole: 'Frontend Engineer',
    status: 'Available',
    topProject: 'Real-Time Design Canvas',
    verifiedBadge: 'UI Master',
    resumeUrl: '#'
  },
  {
    id: 'cand-5',
    name: 'Carlos Rivera',
    role: 'Cloud & DevOps Engineer',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    college: 'Texas A&M University',
    location: 'Austin, TX',
    skills: ['Terraform', 'AWS', 'Kubernetes', 'Docker', 'Python', 'CI/CD'],
    verifiedSkillsCount: 6,
    projectsCompleted: 4,
    assessmentScore: 89,
    aiMatchScore: 81,
    targetMatchRole: 'Cloud Infrastructure Intern',
    status: 'Available',
    topProject: 'Automated CI/CD Kubernetes GitOps',
    verifiedBadge: 'Cloud Certified',
    resumeUrl: '#'
  }
];

export const mockInstitutionData = {
  institutionName: 'Apex Institute of Technology',
  stats: {
    totalStudents: 1450,
    activeStudents: 1120,
    projectsCompleted: 380,
    averageSkillScore: 78,
    studentsPlaced: 410,
    placementRate: '86.4%',
    hiringPartnersCount: 64,
    activeMentors: 32
  },
  skillGrowthTrends: [
    { month: 'Oct', java: 62, cloud: 30, react: 40, python: 50 },
    { month: 'Nov', java: 68, cloud: 36, react: 48, python: 56 },
    { month: 'Dec', java: 74, cloud: 42, react: 55, python: 63 },
    { month: 'Jan', java: 80, cloud: 50, react: 62, python: 71 },
    { month: 'Feb', java: 86, cloud: 60, react: 70, python: 79 },
    { month: 'Mar', java: 90, cloud: 68, react: 78, python: 85 }
  ],
  techPopularity: [
    { name: 'Java & Spring Boot', count: 480, growth: '+24%' },
    { name: 'React & Next.js', count: 420, growth: '+31%' },
    { name: 'Python & AI/ML', count: 390, growth: '+45%' },
    { name: 'AWS & Cloud DevOps', count: 280, growth: '+52%' },
    { name: 'SQL & Database Design', count: 310, growth: '+18%' }
  ],
  assessmentPerformance: [
    { range: '90-100% (Expert)', students: 310, color: '#10b981' },
    { range: '75-89% (Proficient)', students: 640, color: '#6366f1' },
    { range: '60-74% (Intermediate)', students: 360, color: '#f59e0b' },
    { range: '< 60% (Needs Improvement)', students: 140, color: '#ef4444' }
  ],
  studentPerformanceList: [
    { id: 's-1', name: 'Alex Johnson', department: 'Computer Science', skills: 'Java, Spring Boot, React', projects: 5, assessmentScore: '85%', portfolioScore: '82%', status: 'Active (Shortlisted by TechNova)' },
    { id: 's-2', name: 'Maya Patel', department: 'Data Science & AI', skills: 'Python, FastAPI, LangChain', projects: 4, assessmentScore: '91%', portfolioScore: '89%', status: 'Placed @ Apex AI' },
    { id: 's-3', name: 'Liam Smith', department: 'Information Tech', skills: 'Java, Go, Kubernetes', projects: 6, assessmentScore: '88%', portfolioScore: '86%', status: 'Active (Interviewing)' },
    { id: 's-4', name: 'Emily Zhang', department: 'Computer Science', skills: 'React, TypeScript, Next.js', projects: 7, assessmentScore: '94%', portfolioScore: '92%', status: 'Placed @ ByteWave' },
    { id: 's-5', name: 'Carlos Rivera', department: 'Cloud Systems', skills: 'AWS, Terraform, Docker', projects: 4, assessmentScore: '89%', portfolioScore: '81%', status: 'Active (Seeking)' },
    { id: 's-6', name: 'Rohan Sharma', department: 'Computer Science', skills: 'Java, MySQL, Spring Boot', projects: 3, assessmentScore: '78%', portfolioScore: '74%', status: 'Active' },
    { id: 's-7', name: 'Zoe Martinez', department: 'Data Science', skills: 'Python, PyTorch, SQL', projects: 4, assessmentScore: '84%', portfolioScore: '80%', status: 'Active' },
    { id: 's-8', name: 'Kavita Reddy', department: 'Cybersecurity', skills: 'Linux, Networking, Python', projects: 3, assessmentScore: '81%', portfolioScore: '76%', status: 'Active' }
  ]
};

export const mockNotifications = [
  {
    id: 'notif-1',
    title: 'Project Invitation: Join Cloud DevOps Pipeline',
    message: 'Sarah Miller invited you to take the open DevOps & Docker lead role on "Automated CI/CD Kubernetes GitOps".',
    time: '15 minutes ago',
    type: 'project',
    read: false,
    badge: 'Invite',
    actionText: 'View Project',
    targetTab: 'projects'
  },
  {
    id: 'notif-2',
    title: 'Recruiter Viewed Your Verified Portfolio',
    message: 'Sarah Jenkins, Talent Acquisition Lead at TechNova Solutions, viewed your verified skills and Spring Boot projects.',
    time: '2 hours ago',
    type: 'recruiter',
    read: false,
    badge: 'Recruiter',
    actionText: 'View Match',
    targetTab: 'jobs'
  },
  {
    id: 'notif-3',
    title: 'Assessment Verified: Java Fundamentals (Score: 85%)',
    message: 'Congratulations! You passed the Java Diagnostic Assessment and earned the "Java Certified Professional" badge.',
    time: '1 day ago',
    type: 'assessment',
    read: true,
    badge: 'Certificate',
    actionText: 'View Badge',
    targetTab: 'portfolio'
  },
  {
    id: 'notif-4',
    title: 'Mentorship Confirmed with Priya Sharma',
    message: 'Your 1:1 mentorship session "Spring Boot Microservices & AWS Deep Dive" is scheduled for tomorrow at 3:00 PM PST.',
    time: '1 day ago',
    type: 'mentor',
    read: true,
    badge: 'Calendar',
    actionText: 'View Session',
    targetTab: 'mentors'
  },
  {
    id: 'notif-5',
    title: 'New AI Job Match: 87% Match with TechNova',
    message: 'A new Software Engineer Intern position matching your Java, Spring Boot, and PostgreSQL skills was posted.',
    time: '2 days ago',
    type: 'job',
    read: true,
    badge: 'Career Match',
    actionText: 'Apply Now',
    targetTab: 'jobs'
  }
];

export const mockSampleResumeText = `
ALEX JOHNSON
alex.johnson@apextech.edu | (555) 234-5678 | San Francisco, CA | github.com/alex-johnson | linkedin.com/in/alexjohnson-tech

OBJECTIVE:
Motivated Computer Engineering student seeking a Software Engineering Internship to apply Java, Spring Boot, and modern web development skills to high-impact production applications.

EDUCATION:
Apex Institute of Technology, San Francisco, CA
Bachelor of Science in Computer Engineering | Expected May 2026 | GPA: 3.82/4.0
Relevant Coursework: Data Structures & Algorithms, Database Management Systems, Operating Systems, Web Development, Object-Oriented Software Design.

TECHNICAL SKILLS:
- Languages: Java 21, JavaScript (ES6+), HTML5, CSS3, SQL
- Frameworks & Libraries: Spring Boot, Spring Data JPA, Spring Security, React.js, Tailwind CSS, JUnit 5, Mockito
- Databases & Tools: PostgreSQL, MySQL, Git, GitHub, Postman, Maven, VS Code, IntelliJ IDEA

PROJECTS:
1. E-Commerce Microservices Platform (Spring Boot, React, MySQL)
- Engineered a modular backend with Spring Boot implementing authentication with JWT and Spring Security.
- Designed relational schemas in PostgreSQL with Hibernate JPA for products, shopping carts, and order processing.
- Integrated RESTful APIs with Swagger/OpenAPI documentation and wrote automated tests achieving 82% coverage.

2. Real-Time Collaborative Code & Chat App (Java, WebSocket, React)
- Implemented bidirectional full-duplex messaging using STOMP protocol over WebSockets.
- Created responsive frontend interface using React hooks and Monaco Editor for real-time syntax highlighting.

ACHIEVEMENTS & CERTIFICATIONS:
- Skill Bridge Java Certified Professional (Score: 85%)
- 1st Place - Apex Annual 48-Hour Hackathon 2025
- Dean's Honor List (All Semesters)
`;
