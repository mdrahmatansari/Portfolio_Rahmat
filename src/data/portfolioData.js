/**
 * Central Data Configuration for Md Rahmat Ansari's Portfolio
 * All personal details, project records, skills, and social links can be edited here.
 */

export const personalInfo = {
  name: "Md Rahmat Ansari",
  preferredName: "Rahmat",
  role: "B.Tech CSE Student | Developer | Builder | Future Entrepreneur",
  badge: "B.Tech CSE Student • Developer • Builder",
  tagline: "Building. Learning. Growing. Creating something meaningful.",
  location: "Bihar, India",
  college: "Shershah Engineering College, Sasaram",
  university: "Bihar Engineering University (BEU)",
  degree: "B.Tech in Computer Science & Engineering",
  status: "Currently Pursuing (Undergraduate)",
  heroHeadline: "Building Digital Experiences That Matter.",
  heroSubheadline:
    "I’m Md Rahmat Ansari — a Computer Science Engineering student passionate about technology, software development and turning ideas into real-world products.",
  aboutStory: [
    "I’m Md Rahmat Ansari, a Computer Science Engineering student from Bihar, India. I’m passionate about software development, web technologies and building useful digital products.",
    "My approach is simple: learn something, build something, improve it and keep moving forward.",
    "I enjoy working on websites, applications, student-focused platforms, productivity tools and technology projects. Alongside coding, I’m also interested in entrepreneurship, product development and building something meaningful of my own.",
    "I believe that technology becomes valuable when it solves real problems."
  ],
  resumeUrl: "/assets/resume.pdf",
  profileImage: "/assets/profile.jpg",
  phone: "+91 82928 73784", // Editable placeholder
  email: "rahmatansari.cse@gmail.com",
  professionalSummary:
    "Motivated Computer Science & Engineering student and developer with hands-on experience in web development, software projects, product development, user acceptance testing, brand development, and community-focused initiatives. Founder of ZARQUIN® – Fearless & Premium and Co-Founder at Mindsnaps, with experience working across technology, entrepreneurship, testing, and brand development. Built and deployed multiple real-world web platforms including MomPDF, NetSpeedPro, Learn Ajmat, and ZARQUIN. Passionate about software development, emerging technologies, entrepreneurship, and building practical digital products that solve real-world problems.",
  careerObjective:
    "To build a career in the technology industry where I can apply my programming, software development, testing, and entrepreneurial skills to create practical digital products, solve real-world problems, learn emerging technologies, and contribute to innovative projects.",
  declaration:
    "I hereby declare that the information provided above is true and correct to the best of my knowledge.",
};

export const socialLinks = [
  {
    id: "github",
    name: "GitHub",
    url: "https://github.com/mdrahmatansari",
    handle: "github.com/mdrahmatansari",
    iconName: "Github",
    color: "hover:text-white hover:border-slate-400",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/mdrahmat/",
    handle: "linkedin.com/in/mdrahmat",
    iconName: "Linkedin",
    color: "hover:text-blue-500 hover:border-blue-500/50",
  },
  {
    id: "x",
    name: "X (Twitter)",
    url: "https://x.com/Iamrahmat_7",
    handle: "@Iamrahmat_7",
    iconName: "Twitter",
    color: "hover:text-sky-400 hover:border-sky-400/50",
  },
  {
    id: "instagram",
    name: "Instagram",
    url: "https://www.instagram.com/iamrahmat_7/",
    handle: "@iamrahmat_7",
    iconName: "Instagram",
    color: "hover:text-pink-500 hover:border-pink-500/50",
  },
  {
    id: "facebook",
    name: "Facebook",
    url: "https://www.facebook.com/mdrahmat.ansari.520562",
    handle: "facebook.com/mdrahmat.ansari.520562",
    iconName: "Facebook",
    color: "hover:text-blue-600 hover:border-blue-600/50",
  },
  {
    id: "email",
    name: "Email",
    url: "mailto:rahmatansari.cse@gmail.com",
    handle: "rahmatansari.cse@gmail.com",
    iconName: "Mail",
    color: "hover:text-indigo-400 hover:border-indigo-400/50",
  },
];

export const quickStats = [
  {
    id: "btech",
    badge: "B.Tech",
    title: "Computer Science & Engineering",
    description: "Shershah Engineering College (BEU)",
    icon: "GraduationCap",
  },
  {
    id: "developer",
    badge: "Developer",
    title: "Web & Software Development",
    description: "Modern JavaScript, React, APIs & Tooling",
    icon: "Code2",
  },
  {
    id: "builder",
    badge: "Builder",
    title: "Real-world Projects",
    description: "Student platforms, utilities & web apps",
    icon: "Hammer",
  },
  {
    id: "entrepreneur",
    badge: "Entrepreneur",
    title: "Future Business Builder",
    description: "ZARQUIN® Lifestyle & digital ventures",
    icon: "Rocket",
  },
];

export const personalValues = [
  {
    id: "learn",
    step: "01",
    title: "Learn",
    description: "Continuously learning new technologies and concepts.",
    icon: "BookOpen",
    gradient: "from-blue-500/20 to-indigo-500/20",
    borderGlow: "group-hover:border-blue-500/50",
    tag: "Continuous Growth"
  },
  {
    id: "build",
    step: "02",
    title: "Build",
    description: "Turning ideas into functional projects.",
    icon: "Cpu",
    gradient: "from-indigo-500/20 to-purple-500/20",
    borderGlow: "group-hover:border-indigo-500/50",
    tag: "Practical Action"
  },
  {
    id: "improve",
    step: "03",
    title: "Improve",
    description: "Iterating and improving projects based on feedback.",
    icon: "Sparkles",
    gradient: "from-purple-500/20 to-pink-500/20",
    borderGlow: "group-hover:border-purple-500/50",
    tag: "Refinement"
  },
  {
    id: "create",
    step: "04",
    title: "Create",
    description: "Working toward meaningful products and businesses.",
    icon: "Flame",
    gradient: "from-amber-500/20 to-orange-500/20",
    borderGlow: "group-hover:border-amber-500/50",
    tag: "Long-term Vision"
  },
];

export const skillCategories = [
  {
    id: "programming",
    title: "Programming Languages",
    icon: "Terminal",
    description: "Core programming languages used for systems, algorithms, and logic.",
    skills: ["Python", "Java", "C/C++", "JavaScript", "HTML", "CSS"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    icon: "Layout",
    description: "Building responsive, modern, and accessible user interfaces.",
    skills: ["React", "Vite", "Tailwind CSS", "Responsive Web Design", "DOM Manipulation", "CSS3 Animations"],
  },
  {
    id: "backend-db",
    title: "Backend & Database",
    icon: "Database",
    description: "Architecting reliable application backends, APIs, and data storage.",
    skills: ["Node.js", "Firebase", "SQLite", "REST APIs", "CRUD Operations", "JSON Data Modeling"],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    icon: "Wrench",
    description: "Development environments, hosting platforms, and version control.",
    skills: ["Git", "GitHub", "Firebase Hosting", "Netlify", "Cloudflare Pages", "Android Studio", "VS Code"],
  },
  {
    id: "cs-fundamentals",
    title: "Computer Science Core",
    icon: "Cpu",
    description: "Theoretical and foundational computer science disciplines.",
    skills: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Computer Organization & Architecture",
      "Database Management Systems",
      "Object-Oriented Programming",
      "Digital Electronics",
      "Formal Languages & Automata Theory",
    ],
  },
  {
    id: "interests",
    title: "Interests & Focus Areas",
    icon: "Compass",
    description: "Emerging domains and creative technological pursuits.",
    skills: [
      "Artificial Intelligence",
      "Web Development",
      "Product Development",
      "Entrepreneurship",
      "UI/UX Design",
      "Automation",
    ],
  },
];

export const projects = [
  {
    id: "netspeedpro",
    title: "NetSpeedPro",
    category: "Web Application",
    tagline: "Modern Internet Speed Testing Web Application",
    description:
      "NetSpeedPro is a modern internet speed testing web application designed to measure and display internet connection performance through a clean, real-time user-friendly interface.",
    fullDescription:
      "Engineered to provide real-time connection insights with zero clutter. Features accurate download speed calculation, upload telemetry, ping response, and latency metrics with an intuitive gauge-based design.",
    technologies: ["React", "Vite", "JavaScript", "Tailwind CSS", "Web APIs"],
    features: [
      "Internet speed testing engine",
      "Real-time download speed metric",
      "Upload speed calculation",
      "Latency & jitter ping information",
      "Modern responsive interface with interactive speedometer",
      "Fast, lightweight performance and mobile optimization",
    ],
    githubUrl: "https://github.com/mdrahmatansari/NetSpeedPro",
    demoUrl: "https://netspeedpro.rahmatansari4171.workers.dev/",
    image: "/assets/projects/netspeedpro.png",
    status: "Live & Active",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    gradient: "from-emerald-600/20 via-teal-600/10 to-transparent",
    accentColor: "#10b981",
  },
  {
    id: "mompdf",
    title: "MomPDF",
    category: "Productivity Platform",
    tagline: "All-in-One Modern PDF Utility & AI Productivity Platform",
    description:
      "MomPDF is a serious PDF utility platform concept designed to provide multiple document transformation tools and AI summarization from a unified interface.",
    fullDescription:
      "Conceived as a powerful productivity suite for students, professionals, and businesses. Handles conversions, security operations, file optimization, and smart AI-powered document extraction without complex multi-tab workflows.",
    technologies: ["React", "JavaScript", "Node.js", "PDF Processing", "Cloudflare Workers", "REST APIs"],
    features: [
      "Split and Merge PDF files",
      "Compress PDF without severe quality loss",
      "Multi-format conversion (PDF to Word, Excel, PPT, JPG & vice versa)",
      "OCR (Optical Character Recognition) for scanned files",
      "Watermark, protect with password & unlock PDFs",
      "Crop PDF pages & PDF/A archival compliance",
      "AI PDF summarization and key insights generator",
      "Workspace session and file queue management",
    ],
    githubUrl: "https://github.com/mdrahmatansari/MomPDF",
    demoUrl: "https://mompdf.rahmatansari4171.workers.dev/",
    image: "/assets/projects/mompdf.png",
    status: "Live & Active",
    badgeColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    gradient: "from-indigo-600/20 via-blue-600/10 to-transparent",
    accentColor: "#6366f1",
  },
  {
    id: "apna-beu",
    title: "Apna BEU: Syllabus, PYQs & AI",
    category: "Student Platform / App",
    tagline: "Academic Resource Hub & AI Assistant for BEU Students",
    description:
      "Apna BEU is an all-in-one student-focused platform designed to provide academic syllabus, previous year questions, and AI-assisted study tools for Bihar Engineering University students.",
    fullDescription:
      "Created specifically to solve real challenges faced by engineering students across affiliated colleges in Bihar. Features semester-wise syllabus, AI-assisted past question papers, SGPA calculators, attendance tracking, and official university notices with 10K+ active downloads.",
    technologies: ["Android", "React", "JavaScript", "Firebase", "Academic APIs"],
    features: [
      "Latest semester-wise BEU syllabus catalog",
      "AI-assisted syllabus topics search and explanation",
      "Previous Year Questions (PYQs) organized by branch and subject",
      "AI-assisted PYQ solutions and question breakdown",
      "Direct university results link & official notice board",
      "Smart student attendance percentage tracker",
      "Class timetable generator & academic holiday calendar",
      "Semester SGPA/CGPA grade point calculator",
      "GATE syllabus guide & GATE previous year question vault",
    ],
    targetUsers: "Bihar Engineering University (BEU) Students (10K+ Downloads)",
    githubUrl: "https://github.com/mdrahmatansari/Apna-BEU",
    demoUrl: "https://apnabeu.preview.dev",
    image: "/assets/projects/apnabeu.png",
    status: "10K+ Downloads • 4.6★",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    gradient: "from-amber-600/20 via-orange-600/10 to-transparent",
    accentColor: "#f59e0b",
  },
  {
    id: "zarquin-lifestyle",
    title: "ZARQUIN Lifestyle",
    category: "E-Commerce",
    tagline: "Fearless & Premium — College Lifestyle & Apparel Brand Concept",
    description:
      "ZARQUIN Lifestyle is a premium college lifestyle and apparel e-commerce platform focused on modern student fashion, premium streetwear, and collegiate identity.",
    fullDescription:
      "Built as a full-stack digital storefront concept for the ZARQUIN® brand. Integrates product discovery, dynamic filtering, interactive cart/bag operations, authentication flows, and an intuitive admin inventory dashboard.",
    technologies: ["React", "Cloudflare Pages", "JavaScript", "Modern CSS", "Web APIs"],
    features: [
      "Curated apparel product categories & collections",
      "Interactive product details view with size guide & photo galleries",
      "Live search and branch/style attribute filters",
      "Persistent shopping bag & checkout preview",
      "User authentication and profile orders history",
      "Admin dashboard for product catalog management",
      "College-focused aesthetic branding & lookbook showcase",
    ],
    brandTagline: "ZARQUIN® — Fearless & Premium",
    githubUrl: "https://github.com/mdrahmatansari/Zarquin-Lifestyle",
    demoUrl: "https://zarquin.pages.dev/",
    image: "/assets/projects/zarquin.png",
    status: "Live on Cloudflare",
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    gradient: "from-purple-600/20 via-violet-600/10 to-transparent",
    accentColor: "#a855f7",
  },
  {
    id: "learn-ajmat",
    title: "Learn Ajmat",
    category: "Education",
    tagline: "Foreign-Language Learning & Course Delivery Platform",
    description:
      "Learn Ajmat is an educational platform concept focused on foreign-language learning, structured lesson delivery, and student progress tracking.",
    fullDescription:
      "Designed to simplify foreign language education with structured curriculum tracks, interactive lesson browsing, user registration, student learning dashboards, and administrative course management.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Netlify Hosting", "Responsive UI"],
    features: [
      "Modular foreign-language course browsing",
      "Comprehensive course syllabus & preview details",
      "Student authentication & account onboarding",
      "Course enrollment flow & active subscriptions",
      "Personalized student learning progress dashboard",
      "Admin panel for instructor course creation and uploads",
      "Interactive practice sessions",
    ],
    githubUrl: "https://github.com/mdrahmatansari/Learn-Ajmat",
    demoUrl: "https://learnajmat.netlify.app/learn-ajmat/index.html",
    image: "/assets/projects/learnajmat.png",
    status: "Live on Netlify",
    badgeColor: "bg-sky-500/10 text-sky-400 border-sky-500/20",
    gradient: "from-sky-600/20 via-cyan-600/10 to-transparent",
    accentColor: "#0284c7",
  },
  {
    id: "sarkariresultwala",
    title: "SarkariResultWala",
    category: "Web Application",
    tagline: "Government Jobs, Results, Admit Cards & Exam Updates Portal",
    description:
      "SarkariResultWala is a centralized portal providing fast access to government job notifications, exam results, admit cards, answer keys, syllabi, and admission updates.",
    fullDescription:
      "Built to help aspirants quickly find verified exam updates, latest job openings, admit cards, and official forms in one organized interface with built-in search and category navigation.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Render", "Web APIs"],
    features: [
      "Categorized Results, Admit Cards & Latest Jobs columns",
      "Real-time search for exams, results, and job notifications",
      "Quick-access highlights for trending forms and exam dates",
      "Dedicated sections for Answer Key, Syllabus, Documents & Admission",
      "Clean, mobile-friendly portal layout with channel links",
    ],
    githubUrl: "https://github.com/mdrahmatansari",
    demoUrl: "https://sarkariresultwala.onrender.com/",
    image: "/assets/projects/sarkariresultwala.jpg",
    status: "Live on Render",
    badgeColor: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    gradient: "from-rose-600/20 via-red-600/10 to-transparent",
    accentColor: "#e11d48",
  },
  {
    id: "cricpro",
    title: "CricPro",
    category: "Web Application",
    tagline: "Live Sports Matches, Events & 24/7 Channels Platform",
    description:
      "CricPro is a live sports events and match schedule web application covering Cricket, Football, and Racing with real-time filtering, team search, and 24/7 live channel access.",
    fullDescription:
      "Designed for sports fans to track live and upcoming matches across Cricket, Football, and Racing. Features instant team/event search, category and status filters (Live Now, Upcoming), match schedules, language selection, and live channel access.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Web APIs", "Responsive UI"],
    features: [
      "Live & upcoming matches dashboard across Cricket, Football, and Racing",
      "Real-time team and event search with category filters",
      "24/7 Live TV Channels and structured match schedule views",
      "Language selection and quick community channel links",
      "Clean dark-themed responsive sports UI",
    ],
    githubUrl: "https://github.com/mdrahmatansari",
    demoUrl: "https://cricpro.online/",
    image: "/assets/projects/cricpro.jpg",
    status: "Live & Active",
    badgeColor: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    gradient: "from-orange-600/20 via-amber-600/10 to-transparent",
    accentColor: "#f97316",
  },
  {
    id: "mealcampus",
    title: "MealCampus",
    category: "Student Platform",
    tagline: "Hostel Dining Reimagined for Bihar Institutions",
    description:
      "MealCampus is an institutional campus dining and mess platform designed for engineering and polytechnic colleges across Bihar to deliver nutritious, hygienic, and affordable student meals.",
    fullDescription:
      "Built to transform student mess operations with predictable hygiene and nutritional standards. Features campus thali breakdown (balanced macro ratio, FSSAI hygiene standards), indicative monthly subscription plans (~₹3,500/month), sample menus, event orders, and institutional partnership flows.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Netlify", "Responsive UI"],
    features: [
      "Institutional dining model delivering 4 daily nutritious meal slots",
      "Standard campus thali breakdown with balanced macro ratios and FSSAI standards",
      "Sample menu exploration and special event catering orders",
      "College & polytechnic institutional partnership inquiry flows",
      "Clean, modern, and accessible responsive web interface hosted on Netlify",
    ],
    githubUrl: "https://github.com/mdrahmatansari",
    demoUrl: "https://mealcampus.netlify.app/",
    image: "/assets/projects/mealcampus.jpg",
    status: "Live on Netlify",
    badgeColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    gradient: "from-emerald-600/20 via-teal-600/10 to-transparent",
    accentColor: "#059669",
  },
];

export const entrepreneurshipVenture = {
  brand: "ZARQUIN®",
  tagline: "Fearless & Premium",
  founder: "Md Rahmat Ansari",
  role: "Founder & Creative Director",
  status: "Active Brand Concept & Venture",
  description:
    "ZARQUIN® is a premium lifestyle apparel brand concept focused on creating high-quality fashion products and developing a long-term lifestyle brand.",
  vision:
    "Build a premium lifestyle brand that can grow beyond apparel into multiple product categories, delivering confidence and elegance to ambitious youth and college students.",
  pillars: [
    {
      title: "Fearless Identity",
      desc: "Designed for ambitious individuals who embrace challenges and forge their own paths.",
    },
    {
      title: "Premium Craftsmanship",
      desc: "Committed to superior materials, modern fits, and minimalist aesthetic silhouettes.",
    },
    {
      title: "Multicategory Expansion",
      desc: "A vision that starts with collegiate streetwear and expands into everyday lifestyle essentials.",
    },
  ],
};

export const workExperience = [
  {
    id: "josh-talks",
    role: "Speaker Gender Check of Child Speech",
    organization: "Josh Talks",
    employmentType: "Full-time",
    period: "May 2026 – Present",
    duration: "5 mos",
    location: "Bihar, India",
    workMode: "Hybrid",
    badge: "AI & Speech Analysis",
    description:
      "Participating in the Speaker Gender Check of Child Speech initiative and contributing to speech/content-related evaluation activities in a hybrid professional environment.",
    points: [
      "Participating in the Speaker Gender Check of Child Speech initiative.",
      "Contributing to speech and audio content evaluation activities.",
      "Collaborating actively in a hybrid professional environment."
    ]
  },
  {
    id: "launched-global",
    role: "Brand Ambassador",
    organization: "LaunchED Global",
    employmentType: "Full-time",
    period: "Feb 2026 – May 2026",
    duration: "4 mos",
    location: "Sasaram, Bihar, India",
    workMode: "Hybrid",
    badge: "Community & Outreach",
    description:
      "Represented LaunchED Global as a Brand Ambassador, supporting community awareness, organizational outreach, and student engagement activities.",
    points: [
      "Represented LaunchED Global as an official Brand Ambassador.",
      "Supported brand awareness, community outreach, and student engagement.",
      "Helped communicate organizational initiatives across regional universities.",
      "Led promotional activities and peer tech workshops."
    ]
  },
  {
    id: "zarquin-founder",
    role: "Founder",
    organization: "ZARQUIN® – Fearless & Premium",
    employmentType: "Self-employed",
    period: "Jan 2026 – Mar 2026",
    duration: "3 mos",
    location: "India",
    workMode: "Remote / Entrepreneurship",
    badge: "Venture / Founder",
    projectUrl: "https://zarquin.pages.dev/",
    description:
      "Founded ZARQUIN®, a premium lifestyle and apparel brand concept. Built brand identity, online shopping platform, and digital presence.",
    points: [
      "Founded ZARQUIN®, a premium college lifestyle & apparel brand concept.",
      "Designed brand identity, product concepts, and business strategy.",
      "Engineered and launched the ZARQUIN online storefront (zarquin.pages.dev).",
      "Explored long-term product roadmaps across multi-category lifestyle segments."
    ]
  },
  {
    id: "apna-beu-uat",
    role: "User Acceptance Testing Analyst",
    organization: "Apna BEU",
    employmentType: "Full-time",
    period: "Sep 2025 – Mar 2026",
    duration: "7 mos",
    location: "Bihar, India",
    workMode: "Hybrid",
    badge: "Testing & Usability QA",
    description:
      "Worked on user acceptance testing (UAT) and product usability for the Apna BEU academic platform serving thousands of engineering students.",
    points: [
      "Conducted extensive User Acceptance Testing (UAT) and workflow validation.",
      "Tested features and UI interactions from an authentic end-user perspective.",
      "Identified functional bugs, edge-cases, and provided actionable engineering feedback.",
      "Significantly elevated app usability and student satisfaction."
    ]
  },
  {
    id: "mindsnaps-cofounder",
    role: "Co-Founder",
    organization: "Mindsnaps",
    employmentType: "Self-employed",
    period: "Aug 2025 – Mar 2026",
    duration: "8 mos",
    location: "Bihar, India",
    workMode: "Hybrid / Leadership",
    badge: "Co-Founder",
    description:
      "Co-founded Mindsnaps, steering product development, technical planning, and educational application initiatives.",
    points: [
      "Co-founded Mindsnaps and directed product development and business strategy.",
      "Participated in sprint planning, feature execution, and digital initiatives.",
      "Collaborated on launching practical tech solutions for student communities."
    ]
  }
];

export const softSkills = [
  "Problem Solving",
  "Communication",
  "Leadership",
  "Team Collaboration",
  "Creativity",
  "Critical Thinking",
  "Adaptability",
  "Time Management",
  "Self Learning",
  "Project Management"
];

export const educationTimeline = [
  {
    period: "2024 — 2028",
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Shershah Engineering College, Sasaram",
    affiliation: "Bihar Engineering University (BEU)",
    status: "Currently Pursuing (Undergraduate)",
    location: "Sasaram, Bihar, India",
    description:
      "Undergoing rigorous foundational and applied engineering curriculum with strong emphasis on software systems, algorithmic problem solving, and modern computer science disciplines.",
    coursework: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Computer Organization & Architecture",
      "Digital Electronics",
      "Database Management Systems",
      "Java & Object-Oriented Programming",
      "Python Programming",
      "Formal Languages & Automata Theory",
    ],
  },
];

export const learningJourney = [
  {
    category: "Programming",
    icon: "Code",
    items: "Python, Java, C/C++, Modern JavaScript",
    description: "Strengthening core problem-solving syntax and computational logic.",
  },
  {
    category: "Web Development",
    icon: "Globe",
    items: "HTML5, CSS3, JavaScript, React, Vite, Tailwind",
    description: "Crafting fast, accessible, and user-centric web applications.",
  },
  {
    category: "Computer Science",
    icon: "Cpu",
    items: "DSA, OS, DBMS, COA, Theory of Computation",
    description: "Mastering the foundational principles behind scalable software architectures.",
  },
  {
    category: "Development Tools",
    icon: "Wrench",
    items: "Git, GitHub, Firebase, Netlify, Cloudflare Pages",
    description: "Streamlining workflow automation, version control, and cloud deployments.",
  },
  {
    category: "Product Building",
    icon: "Layers",
    items: "Web applications, student platforms, productivity tools",
    description: "Translating everyday challenges into functional, real-world digital tools.",
  },
  {
    category: "Entrepreneurship",
    icon: "TrendingUp",
    items: "Brand building, product ideas, business strategy",
    description: "Developing sustainable brand concepts and customer-focused product thinking.",
  },
];

export const buildingHighlights = [
  {
    id: "h1",
    title: "Building Multiple Technology Projects",
    description: "Creating web apps, utilities, and digital platforms from ground up.",
    icon: "FolderGit2",
  },
  {
    id: "h2",
    title: "Developing Student-Focused Digital Solutions",
    description: "Conceptualizing platforms like Apna BEU to assist regional engineering peers.",
    icon: "Users",
  },
  {
    id: "h3",
    title: "Exploring Entrepreneurship Alongside Engineering",
    description: "Spearheading ZARQUIN® to learn branding, commerce, and product vision.",
    icon: "Sparkle",
  },
  {
    id: "h4",
    title: "Working with Modern Web Technologies",
    description: "Utilizing modern React, Vite, Tailwind CSS, and cloud deployment pipelines.",
    icon: "Zap",
  },
  {
    id: "h5",
    title: "Continuously Learning Computer Science Concepts",
    description: "Deepening knowledge in DSA, Operating Systems, DBMS, and Algorithms.",
    icon: "BookOpenCheck",
  },
  {
    id: "h6",
    title: "Experimenting with AI-Powered Applications",
    description: "Exploring practical AI features such as automated summarization & query assistance.",
    icon: "Bot",
  },
];

export const services = [
  {
    id: "web-dev",
    title: "Website Development",
    description: "Modern responsive websites for individuals, businesses, and organizations tailored to brand goals.",
    icon: "Globe",
    badge: "Full Cycle",
  },
  {
    id: "frontend-dev",
    title: "Frontend Development",
    description: "React-based modern user interfaces with fluid state handling and reactive components.",
    icon: "LayoutTemplate",
    badge: "React & Vite",
  },
  {
    id: "landing-pages",
    title: "Landing Pages",
    description: "High-converting, polished, and professional product landing pages with fast load times.",
    icon: "Sparkles",
    badge: "High Impact",
  },
  {
    id: "student-projects",
    title: "Student Projects",
    description: "Academic and educational technology projects built with clean architectures and documentation.",
    icon: "GraduationCap",
    badge: "Academic Tech",
  },
  {
    id: "ui-dev",
    title: "UI Development",
    description: "Clean, responsive, mobile-first design implementations with modern Tailwind CSS.",
    icon: "Palette",
    badge: "Modern UI/UX",
  },
  {
    id: "deployment",
    title: "Website Deployment",
    description: "Seamless deployment and domain setup using platforms such as Netlify, Firebase, and Cloudflare Pages.",
    icon: "CloudUpload",
    badge: "Cloud & CI/CD",
  },
];

export const terminalSnippets = {
  welcome: "Type 'help' to see available commands or click the prompt chips below.",
  commands: {
    help: "Available commands:\n  • about      - Learn about Rahmat's background & vision\n  • skills     - View core technical stack\n  • projects   - View highlighted digital products\n  • zarquin    - Discover the ZARQUIN® venture\n  • education  - View degree & college info\n  • contact    - Get email & social channels\n  • clear      - Clear terminal screen",
    about: "Md Rahmat Ansari\nB.Tech CSE Student @ Shershah Engineering College, Sasaram (BEU)\nLocation: Bihar, India\nPassionate about building digital products that solve real everyday problems.",
    skills: "Languages: Python, Java, C/C++, JavaScript\nFrontend: React, Vite, Tailwind CSS, Responsive Design\nBackend: Node.js, Firebase, SQLite, REST APIs\nCS: DSA, OS, DBMS, COA, OOP",
    projects: "1. NetSpeedPro   - Internet speed testing engine\n2. MomPDF        - All-in-one PDF productivity suite\n3. Apna BEU      - Academic portal for Bihar Engineering University\n4. ZARQUIN       - Fearless & Premium college apparel platform\n5. Learn Ajmat   - Foreign language learning portal",
    zarquin: "ZARQUIN® Lifestyle\nTagline: Fearless & Premium\nFounder: Md Rahmat Ansari\nA modern lifestyle apparel brand concept built for ambitious youth.",
    education: "B.Tech Computer Science & Engineering (2024 — 2028)\nCollege: Shershah Engineering College, Sasaram\nAffiliation: Bihar Engineering University (BEU)\nStatus: Currently Pursuing (Undergraduate)",
    contact: "Email: rahmatansari.cse@gmail.com\nGitHub: github.com/mdrahmatansari\nLinkedIn: linkedin.com/in/mdrahmat\nInstagram: @iamrahmat_7\nX/Twitter: @Iamrahmat_7\nLocation: Bihar, India",
  },
};
