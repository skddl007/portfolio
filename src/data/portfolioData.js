export const PROFILE = {
  name: 'Sandeep Kumar',
  handle: 'skddl007',
  title: 'Software Engineer & AI Systems Builder',
  tagline:
    'Final-year Computer Science student with three internships building production systems in address automation, AI-driven QA agents, and React.js applications. Founder-builder of LibraryConnekto.',
  location: 'Gurugram, India',
  email: 'saneeipk@gmail.com',
  phone: '+91 9982385483',
  githubUrl: 'https://github.com/skddl007',
  linkedinUrl: 'https://linkedin.com/in/sandeep-kumar-ddl',
  leetcodeUrl: 'https://leetcode.com/u/ddlsandeep/',
  resumeUrl: '/Sandeep_Kumar_Resume.pdf',
  avatarUrl: '/avatar.jpg',
  stats: [
    { label: 'Internships', value: '3', detail: 'Beans.ai (2×) & Tracxn' },
    { label: 'Addresses Standardized', value: '200K+', detail: '8+ USPS variations' },
    { label: 'Inference Cost Cut', value: '37%', detail: '30% lower API latency' },
    { label: 'Public GitHub Repos', value: '31', detail: 'Python, TS, AI/ML & Systems' },
  ],
  education: {
    institution: 'Shri Ramswaroop Memorial University (Sitare University)',
    degree: 'B.Tech in Computer Science',
    graduation: 'May 2027',
    leadership: 'President, Founders Forum, Sitare University',
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning',
      'Object-Oriented Programming',
      'Search Engine & Information Retrieval',
      'Operating Systems',
      'Web Application Development',
    ],
    schooling: {
      institution: 'Jawahar Navodaya Vidyalaya, Dholpur, Rajasthan',
      board: 'Class XII · CBSE',
      period: 'Senior Secondary (10+2)',
    },
  },
};

export const EXPERIENCES = [
  {
    id: 'beans-2026',
    role: 'Software Engineer Intern',
    company: 'Beans.ai',
    period: 'Jun 2026 – Aug 2026',
    location: 'Noida, India',
    type: 'Backend & AI Agents',
    summary:
      'Engineered platform-wide address standardization pipelines and an AI-powered Map QA Agent for 3D property maps and enterprise client accounts.',
    highlights: [
      'Built rule-based address correction pipelines handling 8+ USPS format variations, standardizing 200,000+ addresses platform-wide.',
      'Engineered an AI-powered Map QA Agent using dynamic prompting to validate 5+ map types across thousands of 3D property maps.',
      'Quality-checked property maps and addresses for Rently and Redo client accounts through the Property Manager portal.',
    ],
    metrics: [
      { label: 'Addresses Standardized', value: '200,000+' },
      { label: 'USPS Format Rules', value: '8+ Variations' },
      { label: 'Map Types Validated', value: '5+ 3D Types' },
    ],
    techStack: ['Python', 'FastAPI', 'Smarty API', 'Pandas', 'LangChain', 'LangGraph'],
  },
  {
    id: 'tracxn-2025',
    role: 'Automation Engineer Intern',
    company: 'Tracxn',
    period: 'May 2025 – Aug 2025',
    location: 'Bangalore, India',
    type: 'AI Automation & Cloud',
    summary:
      'Benchmarked foundation LLMs, redesigned extraction pipelines for major cost/latency wins, and deployed Dockerized GPU ML models on GCP.',
    highlights: [
      'Benchmarked Qwen-30B, Kimi-K2 and Gemini Flash across 6+ evaluation tasks, directly driving production model-selection decisions.',
      'Cut inference costs by 37% and API response latency by 30% through pipeline redesign and model-selection optimization.',
      'Automated 6+ web scraping and LLM extraction pipelines with Playwright and BeautifulSoup, cutting manual data work by 40%.',
      'Dockerized GPU-based ML models and deployed scalable FastAPI endpoints on GCP Compute Engine for production use.',
    ],
    metrics: [
      { label: 'Inference Cost Reduction', value: '37%' },
      { label: 'API Latency Drop', value: '30%' },
      { label: 'Manual Work Reduced', value: '40%' },
    ],
    techStack: [
      'Python',
      'FastAPI',
      'BeautifulSoup',
      'Playwright',
      'Docker',
      'GCP Compute Engine',
      'ModularAI',
    ],
  },
  {
    id: 'beans-2024',
    role: 'Software Engineer Intern',
    company: 'Beans.ai',
    period: 'May 2024 – Aug 2024',
    location: 'Bathinda, India',
    type: 'Frontend Architecture',
    summary:
      'Led large-scale React.js codebase refactoring and UI modularization to improve maintainability and developer velocity.',
    highlights: [
      'Refactored 470+ files in a production React.js codebase, improving maintainability and significantly reducing debugging overhead.',
      'Modularized UI components and unified CSS conventions, reducing duplication and easing team collaboration.',
    ],
    metrics: [
      { label: 'Production Files Refactored', value: '470+' },
      { label: 'Focus', value: 'UI Modularity' },
    ],
    techStack: ['React.js', 'JavaScript', 'CSS', 'Git', 'GitHub', 'Manual Testing'],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'libraryconnekto',
    title: 'LibraryConnekto',
    subtitle: 'Two-Sided SaaS Marketplace for Study Libraries',
    category: 'SaaS & Systems',
    featured: true,
    badge: 'Selected at iStart Rajasthan (Govt. of Rajasthan)',
    description:
      'Live SaaS platform connecting study library owners and students with GPS attendance, concurrency-safe seat booking, and Razorpay payments.',
    highlights: [
      'Selected at iStart State Level by the Government of Rajasthan.',
      'Shipped a two-sided SaaS marketplace for library owners and students with GPS attendance, seat booking, and Razorpay payments.',
      'Engineered a concurrency-safe booking engine with PostgreSQL row locks and Celery/Redis workflows to prevent double-booking.',
      'Deployed a modular FastAPI backend (SQLAlchemy, JWT) on AWS EC2/RDS with CI/CD and Sentry monitoring.',
    ],
    techStack: [
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'React.js',
      'Redis',
      'Celery',
      'AWS EC2/RDS',
      'Razorpay',
      'Capacitor',
    ],
    liveUrl: 'https://library-connekto-frontend-cs84.vercel.app/',
    architecture: {
      flow: [
        'React / Capacitor Mobile Client',
        'FastAPI + JWT Auth Gateway',
        'PostgreSQL Row-Level Lock (`SELECT ... FOR UPDATE`)',
        'Celery + Redis Async Hold Expiry & Razorpay Webhooks',
      ],
      codeSnippetTitle: 'Concurrency-Safe Seat Reservation Pattern (SQLAlchemy + PostgreSQL)',
      codeLanguage: 'python',
      codeSnippet: `# Prevent double-booking under concurrent checkout requests
with db.begin():
    seat = (
        db.query(LibrarySeat)
        .filter(LibrarySeat.id == seat_id, LibrarySeat.library_id == lib_id)
        .with_for_update(nowait=False)  # PostgreSQL row lock
        .first()
    )
    if not seat or seat.status != "AVAILABLE":
        raise HTTPException(status_code=409, detail="Seat already reserved")

    seat.status = "LOCKED"
    booking = Booking(seat_id=seat.id, student_id=user.id, state="PENDING_PAYMENT")
    db.add(booking)

# Schedule automatic seat release if payment is not completed within TTL
release_unpaid_booking.apply_async(args=[booking.id], countdown=600)`,
    },
  },
  {
    id: 'scantoautoprint',
    title: 'ScantoAutoPrint',
    subtitle: 'Multi-Tenant QR Printing SaaS & Windows Print Agent',
    category: 'SaaS & Systems',
    featured: true,
    badge: 'Live SaaS + Windows Agent',
    description:
      'Customer scans a shop QR code, uploads a document, pays via Cashfree/Razorpay or cash, and the shop Windows agent claims and prints silently.',
    highlights: [
      'Built a multi-tenant QR printing SaaS with Cashfree and cash payments, live tracking, and AWS CloudFormation/ECS deploy scripts.',
      'Developed a Windows print agent (`agent/`) that claims jobs safely via PostgreSQL `FOR UPDATE SKIP LOCKED` and prints silently via SumatraPDF.',
      'Includes automated 30-minute S3/tmp file expiration cleanup and React + TypeScript + Vite + Tailwind frontend.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'React.js',
      'TypeScript',
      'AWS',
      'Cashfree',
      'SumatraPDF',
    ],
    liveUrl: 'https://scantoautoprint.shop',
    githubUrl: 'https://github.com/skddl007/AutoPrint',
    architecture: {
      flow: [
        'QR Scan -> React + TS Upload & Cashfree Checkout',
        'FastAPI + S3 Presigned Upload',
        'PostgreSQL Queue (`FOR UPDATE SKIP LOCKED`)',
        'Windows Print Agent -> Silent SumatraPDF Execution',
      ],
      codeSnippetTitle: 'Lock-Free Print Job Claiming (`FOR UPDATE SKIP LOCKED`)',
      codeLanguage: 'sql',
      codeSnippet: `-- Multiple shop agents poll safely without duplicate printing
WITH next_job AS (
    SELECT id
    FROM print_jobs
    WHERE shop_id = :shop_id
      AND status = 'PAID_QUEUED'
    ORDER BY created_at ASC
    LIMIT 1
    FOR UPDATE SKIP LOCKED
)
UPDATE print_jobs
SET status = 'PRINTING', claimed_at = NOW(), agent_id = :agent_id
FROM next_job
WHERE print_jobs.id = next_job.id
RETURNING print_jobs.*;`,
    },
  },
  {
    id: 'kabaddiguru',
    title: 'KabaddiGuru',
    subtitle: 'AI Kabaddi Analytics & NL2SQL Platform',
    category: 'AI & Agents',
    featured: true,
    badge: 'NL2SQL + Next.js 15 Dashboard',
    description:
      'LLM-based natural-language-to-SQL sports analytics system letting coaches and analysts query player and match statistics in plain English.',
    highlights: [
      'Designed an LLM-based NL2SQL analytics system letting coaches and analysts query player and match statistics in plain English.',
      'Built and deployed prompt-engineered SQL generation and Pydantic-validated execution pipelines on PostgreSQL.',
      'Paired with a Next.js 15 frontend featuring Recharts visualizations, Radix UI components, and match video streaming.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Pydantic',
      'LangChain',
      'Next.js',
      'React.js',
      'Cloud Run',
    ],
    liveUrl: 'https://kabaddiguru-frontend.vercel.app',
    githubUrl: 'https://github.com/skddl007/kabaddiguru',
    secondaryGithubUrl: 'https://github.com/skddl007/Kabaddiguru_Frontend',
    architecture: {
      flow: [
        'Coach Natural Language Query',
        'LangChain Schema-Aware Prompt + Read-Only Guard',
        'Pydantic SQL Validator -> PostgreSQL Execution',
        'Next.js + Recharts Interactive Visualization',
      ],
      codeSnippetTitle: 'Schema-Constrained NL2SQL Verification Pipeline',
      codeLanguage: 'python',
      codeSnippet: `class AnalyticsQuery(BaseModel):
    natural_query: str
    season_id: Optional[int] = None

def execute_nl2sql(payload: AnalyticsQuery, db: Session) -> dict:
    sql = nl2sql_chain.invoke({
        "schema": KABADDI_SCHEMA_DDL,
        "question": payload.natural_query,
    }).strip()

    # Enforce read-only SELECT execution before hitting PostgreSQL
    if not re.match(r"^SELECT\\b", sql, flags=re.IGNORECASE) or ";" in sql.rstrip(";"):
        raise HTTPException(status_code=400, detail="Only single SELECT queries are permitted")

    rows = db.execute(text(sql)).mappings().all()
    return {"sql": sql, "rows": [dict(r) for r in rows]}`,
    },
  },
  {
    id: 'eva-chatbot',
    title: 'EVA Chatbot',
    subtitle: 'Vector Semantic Search & RAG Knowledge Assistant',
    category: 'AI & Agents',
    featured: true,
    description:
      'Semantic search chatbot powered by vector embeddings in PostgreSQL pgvector, LLaMA-3 API custom prompting, and Google OAuth.',
    highlights: [
      'Architected a semantic search chatbot using vector embeddings and `pgvector` for similarity-based knowledge retrieval.',
      'Integrated the LLaMA-3 API with custom prompts and built scalable REST APIs secured with Google OAuth.',
    ],
    techStack: ['Python', 'pgvector', 'LLaMA-3 API', 'PostgreSQL', 'React.js', 'Google OAuth', 'Regex'],
  },
  {
    id: 'dhawani',
    title: 'Dhawani — AI Voice Assistant',
    subtitle: 'Cross-Platform Speech-to-AI Mobile & Web Assistant',
    category: 'AI & Agents',
    featured: true,
    description:
      'Voice AI assistant combining OpenAI Whisper speech recognition, Groq LLM inference, and Transformers, packaged as an Android app via Capacitor.',
    highlights: [
      'Built a voice AI assistant with a FastAPI backend and web frontend, packaged as an Android app using Capacitor.',
      'Integrated OpenAI Whisper, Groq, and Transformers for speech recognition and AI processing, secured with OAuth and JWT.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'OpenAI Whisper',
      'Groq',
      'Transformers',
      'SQLite',
      'MySQL',
      'Docker',
      'Capacitor',
    ],
    githubUrl: 'https://github.com/skddl007/Dhawani---AI-Assistant',
  },
  {
    id: 'veda-ai',
    title: 'VedaAI Grade Assistant',
    subtitle: 'Multimodal OCR Question-Answer Mapping & Auto-Grader',
    category: 'AI & Agents',
    featured: true,
    badge: 'Gemini Vision + Groq Fallback',
    description:
      'Upload a question paper and handwritten student answer sheet to extract questions, locate answers with percentage bounding boxes, and generate AI grades & feedback.',
    highlights: [
      'Two-step multimodal pipeline: extracts questions/marks from PDF or image, then locates and grades handwritten answers.',
      'Returns pixel-accurate bounding boxes (% of page dimensions) so React overlays highlight exact answer regions.',
      'Implements automatic multi-key Gemini rotation with seamless Groq Llama 3.2 90B Vision fallback on quota errors.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'Gemini Vision',
      'Groq Llama 3.2 Vision',
      'React 18',
      'Tailwind CSS',
      'Docker',
    ],
    liveUrl: 'https://veda-ai-question-answer-mapping.vercel.app',
    githubUrl: 'https://github.com/skddl007/Veda-Ai-Question-Answer-mapping',
    architecture: {
      flow: [
        'PDF / Image Upload -> pypdfium2 Page Rendering',
        'Step 1: Gemini Vision Question Extraction',
        'Step 2: Handwritten Answer Mapping + Grading (Groq Fallback)',
        'Split-Pane React Viewer with % Bounding-Box Overlays',
      ],
      codeSnippetTitle: 'Resilient Multimodal Key Rotation + Fallback',
      codeLanguage: 'python',
      codeSnippet: `def call_vision_with_fallback(images: list[Image], prompt: str) -> dict:
    for key in GEMINI_API_KEYS:
        try:
            return invoke_gemini_vision(api_key=key, images=images, prompt=prompt)
        except QuotaExceededError:
            continue  # Rotate to next Gemini key seamlessly

    # Fall back to Groq Llama 3.2 90B Vision when Gemini keys are exhausted
    return invoke_groq_vision(model="llama-3.2-90b-vision-preview", images=images, prompt=prompt)`,
    },
  },
  {
    id: 'iot-healthcare-fusion',
    title: 'Multi-Sensor IoT Healthcare Data Fusion',
    subtitle: 'LSTM Activity Recognition & Risk Signal Classifier',
    category: 'ML & Systems',
    featured: false,
    description:
      'Streamlit ML application classifying MHEALTH-style multi-sensor time-series uploads with a trained LSTM model and flagging high-intensity activity risk signals.',
    highlights: [
      'Processes overlapping sensor windows from multi-sensor healthcare streams.',
      'Trained LSTM deep learning model deployed via interactive Streamlit interface.',
    ],
    techStack: ['Python', 'PyTorch / LSTM', 'Jupyter', 'Streamlit', 'Time-Series ML'],
    liveUrl: 'https://xasrxuqqrhqdhzhop4kxie.streamlit.app/',
    githubUrl: 'https://github.com/skddl007/Multi-Sensor-IoT-Healthcare-Data-Fusion',
  },
  {
    id: 'drive-your-self',
    title: 'Drive-Your-Self',
    subtitle: 'DSA Practice & Interview Preparation Platform',
    category: 'Full-Stack',
    featured: false,
    description:
      'Structured SDE and Advanced DSA practice sheets with streak tracking, topic/difficulty breakdowns, personal notes, and Supabase Postgres persistence.',
    highlights: [
      'Curated SDE Sheet and Advanced Sheet with completion tracking, daily streak analytics, and per-problem notes.',
      'Built with React, TypeScript, Tailwind CSS, and Supabase Auth + PostgreSQL.',
    ],
    techStack: ['TypeScript', 'React.js', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    liveUrl: 'https://drive-your-self.vercel.app',
    githubUrl: 'https://github.com/skddl007/Drive-Your-Self',
  },
];

export const GITHUB_REPOS = [
  {
    name: 'AutoPrint',
    description: 'Multi-tenant QR printing SaaS (FastAPI + React/TS + PostgreSQL + Windows SumatraPDF print agent + AWS CloudFormation).',
    language: 'TypeScript',
    category: 'Full-Stack',
    githubUrl: 'https://github.com/skddl007/AutoPrint',
    liveUrl: 'https://auto-print-sandy.vercel.app',
    updated: 'Dec 2026',
  },
  {
    name: 'kabaddiguru',
    description: 'AI Kabaddi Analytics backend with LLM-driven NL2SQL pipelines on PostgreSQL and FastAPI.',
    language: 'Python',
    category: 'AI / ML',
    liveUrl: 'https://kabaddiguru-frontend.vercel.app',
    githubUrl: 'https://github.com/skddl007/kabaddiguru',
    updated: 'Dec 2026',
  },
  {
    name: 'Veda-Ai-Question-Answer-mapping',
    description: 'Multimodal Gemini Vision + Groq fallback grader mapping handwritten student answer sheets with bounding boxes.',
    language: 'JavaScript',
    category: 'AI / ML',
    githubUrl: 'https://github.com/skddl007/Veda-Ai-Question-Answer-mapping',
    liveUrl: 'https://veda-ai-question-answer-mapping.vercel.app',
    updated: 'Aug 2026',
  },
  {
    name: 'Dhawani---AI-Assistant',
    description: 'Voice AI assistant powered by OpenAI Whisper, Groq, Transformers, FastAPI, Docker, and Capacitor Android packaging.',
    language: 'Python',
    category: 'AI / ML',
    githubUrl: 'https://github.com/skddl007/Dhawani---AI-Assistant',
    updated: 'Sep 2026',
  },
  {
    name: 'AI_ML_Chatbot',
    description: 'Early AI/ML conversational assistant notebook & prototype.',
    language: 'Jupyter Notebook',
    category: 'AI / ML',
    githubUrl: 'https://github.com/skddl007/AI_ML_Chatbot',
    updated: 'May 2025',
    stars: 1,
  },
  {
    name: 'Loan-Approval-Prediction',
    description: 'End-to-end ML classification model with web interface hosted on Render.',
    language: 'HTML',
    category: 'AI / ML',
    githubUrl: 'https://github.com/skddl007/Loan-Approval-Prediction',
    liveUrl: 'https://loan-approval-prediction-ot0w.onrender.com/',
    updated: 'Nov 2024',
  },
  {
    name: 'Multi-Sensor-IoT-Healthcare-Data-Fusion',
    description: 'LSTM-based MHEALTH sensor activity classifier and high-intensity risk detector deployed on Streamlit.',
    language: 'Jupyter Notebook',
    category: 'AI / ML',
    githubUrl: 'https://github.com/skddl007/Multi-Sensor-IoT-Healthcare-Data-Fusion',
    liveUrl: 'https://xasrxuqqrhqdhzhop4kxie.streamlit.app/',
    updated: 'May 2026',
  },
  {
    name: 'Drive-Your-Self',
    description: 'DSA Practice Platform with SDE & Advanced Sheets, streak tracking, and Supabase backend.',
    language: 'TypeScript',
    category: 'Full-Stack',
    githubUrl: 'https://github.com/skddl007/Drive-Your-Self',
    liveUrl: 'https://drive-your-self.vercel.app',
    updated: 'Sep 2025',
    forks: 1,
  },
  {
    name: 'CricketAuction',
    description: 'Interactive cricket player auction web application deployed on Vercel.',
    language: 'Python',
    category: 'Full-Stack',
    githubUrl: 'https://github.com/skddl007/CricketAuction',
    liveUrl: 'https://cricket-auction-teal.vercel.app',
    updated: 'Dec 2025',
  },
  {
    name: 'Founders_Forum',
    description: 'Community platform for Sitare University Founders Forum with Supabase auth, student & admin dashboards.',
    language: 'JavaScript',
    category: 'Full-Stack',
    githubUrl: 'https://github.com/skddl007/Founders_Forum',
    updated: 'Sep 2025',
  },
  {
    name: 'local',
    description: 'Native Android exploration built in Kotlin.',
    language: 'Kotlin',
    category: 'Systems & CN',
    githubUrl: 'https://github.com/skddl007/local',
    updated: 'Oct 2026',
  },
  {
    name: 'Chat_Application_CN',
    description: 'Socket-level networked chat application built in Python.',
    language: 'Python',
    category: 'Systems & CN',
    githubUrl: 'https://github.com/skddl007/Chat_Application_CN',
    updated: 'Mar 2026',
  },
  {
    name: 'Building-a-Custom-Distance-Vector-Router',
    description: 'Custom Distance Vector routing protocol implementation in Python for Computer Networks.',
    language: 'Python',
    category: 'Systems & CN',
    githubUrl: 'https://github.com/skddl007/Building-a-Custom-Distance-Vector-Router',
    updated: 'Apr 2026',
  }, {
    name: 'Building-a-Custom-Distance-Vector-Router',
    description: 'Custom Distance Vector routing protocol implementation in Python for Computer Networks.',
    language: 'Python',
    category: 'Systems & CN',
    githubUrl: 'https://github.com/skddl007/Building-a-Custom-Distance-Vector-Router',
    updated: 'Apr 2026',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Languages',
    icon: 'code',
    skills: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    title: 'Backend & Distributed Systems',
    icon: 'server',
    skills: [
      'FastAPI',
      'Flask',
      'RESTful API Design',
      'Microservices Architecture',
      'JWT Authentication',
      'Celery',
      'Pydantic',
    ],
  },
  {
    title: 'AI, LLMs & Agents',
    icon: 'brain',
    skills: [
      'LangChain',
      'LangGraph',
      'PyTorch',
      'Transformers',
      'Scikit-learn',
      'RAG & pgvector',
      'NL2SQL',
      'Voice AI (Whisper)',
      'Playwright / Scraping',
    ],
  },
  {
    title: 'Frontend & Mobile',
    icon: 'layout',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'Capacitor (Android)'],
  },
  {
    title: 'Databases & Caching',
    icon: 'database',
    skills: ['PostgreSQL', 'pgvector', 'MySQL', 'Redis', 'SQLite', 'SQLAlchemy'],
  },
  {
    title: 'Cloud & DevOps',
    icon: 'cloud',
    skills: [
      'AWS (EC2, RDS, S3)',
      'GCP (Cloud Run, Compute Engine)',
      'Docker',
      'CI/CD',
      'Git & GitHub',
      'Sentry',
    ],
  },
];

export const AWARDS = [
  {
    title: 'iStart State-Level Selection (LibraryConnekto)',
    organization: 'Government of Rajasthan',
    detail: 'Selected at State Level for building LibraryConnekto, a live two-sided SaaS marketplace for study libraries.',
  },
  {
    title: '100% B.Tech Computer Science Scholarship',
    organization: 'Sitare Foundation',
    detail: 'Full tuition and residential undergraduate scholarship awarded for academic excellence.',
    period: 'Aug 2023 – Present',
  },
  {
    title: 'ONGC Undergraduate Scholarship',
    organization: 'ONGC Foundation',
    detail: 'Merit scholarship supporting undergraduate engineering studies.',
    period: 'Dec 2024 – Present',
  },
  {
    title: 'District Topper (97.17%) — Class VIII (RBSE)',
    organization: 'Rajasthan State Administration',
    detail: 'Awarded a laptop by the Rajasthan State Administration for achieving 97.17% in the Class 8th RBSE board examination.',
  },
];
