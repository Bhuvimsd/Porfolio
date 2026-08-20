export const personalInfo = {
  name: "Bhuvaneshwaran P S",
  preferredName: "Bhuvaneshwaran",
  title: "Software Engineer & Data Analytics Specialist",
  taglines: [
    "Software Engineer",
    "Full-Stack Developer",
    "Data Analytics Specialist",
    "Power BI & SQL Developer",
    "Generative AI Specialist"
  ],
  bio: "Results-oriented Computer Science and Engineering graduate (2025) with strong problem-solving, analytical, programming, and software development skills. Driven to build innovative, data-backed solutions and high-performance applications.",
  email: "p.s.bhuvi12@gmail.com",
  phone: "+91 6380235535",
  location: "Tamil Nadu, India",
  status: "Available for Full-Time Roles",
  resumeUrl: "/Bhuvaneshwaran_Resume.pdf",
  socials: {
    github: "https://github.com/Bhuvimsd",
    linkedin: "https://www.linkedin.com/in/bhuvaneshwaran-p-s-041534292/",
    email: "mailto:p.s.bhuvi12@gmail.com",
    phone: "tel:+916380235535",
    resume: "/Bhuvaneshwaran_Resume.pdf"
  },
  stats: [
    { label: "Graduation Year", value: "2025" },
    { label: "Engineering GPA", value: "7.5 / 10" },
    { label: "Key Projects", value: "3+" },
    { label: "Certifications", value: "4+" }
  ]
};

export const skillsData = {
  categories: [
    { id: "all", label: "All Skills" },
    { id: "backend", label: "Languages & Backend" },
    { id: "web", label: "Web & Frontend" },
    { id: "data", label: "Data Analytics & BI" },
    { id: "ai", label: "AI & Tools" }
  ],
  skills: [
    // Backend & Languages
    { name: "Python", category: "backend", level: "Advanced", icon: "Terminal", highlight: true },
    { name: "SQL", category: "backend", level: "Advanced", icon: "Database", highlight: true },
    { name: "Oracle SQL", category: "backend", level: "Intermediate", icon: "Server", highlight: false },
    { name: "MySQL", category: "backend", level: "Advanced", icon: "HardDrive", highlight: false },

    // Web
    { name: "React.js", category: "web", level: "Advanced", icon: "Code2", highlight: true },
    { name: "JavaScript (ES6+)", category: "web", level: "Advanced", icon: "FileCode", highlight: true },
    { name: "HTML5 & CSS3", category: "web", level: "Expert", icon: "Layout", highlight: false },

    // Data
    { name: "Power BI", category: "data", level: "Advanced", icon: "BarChart3", highlight: true },
    { name: "DAX", category: "data", level: "Intermediate", icon: "Sigma", highlight: true },
    { name: "Data Cleaning", category: "data", level: "Advanced", icon: "Sparkles", highlight: false },
    { name: "Data Visualization", category: "data", level: "Advanced", icon: "PieChart", highlight: false },
    { name: "Data Modeling", category: "data", level: "Advanced", icon: "Database", highlight: false },

    // AI & Tools
    { name: "Generative AI & LLMs", category: "ai", level: "Advanced", icon: "Cpu", highlight: true },
    { name: "Prompt Engineering", category: "ai", level: "Advanced", icon: "Bot", highlight: true },
    { name: "Git & GitHub", category: "ai", level: "Advanced", icon: "GitBranch", highlight: false },
    { name: "SDLC", category: "ai", level: "Advanced", icon: "Wrench", highlight: false }
  ]
};

export const projectsData = [
  {
    id: "sweet-home",
    title: "House Management System — Sweet Home",
    category: "Full-Stack Web App",
    description: "An intuitive house management system built to streamline tenant/member coordination, rent tracking, daily task delegation, and work schedules in shared living environments.",
    highlights: [
      "Track daily task allocations and responsibilities per member",
      "Automated rent and payment history status tracking",
      "Work schedule coordinator and daily activity logging",
      "Clean, user-friendly responsive dashboard for housemates"
    ],
    tech: ["React.js", "JavaScript", "HTML5/CSS3", "Database Management", "State Management"],
    gradient: "from-cyan-500 to-blue-600",
    badge: "Featured Web App",
    github: "https://github.com/Bhuvimsd/Sweet-Home",
    demo: "#"
  },
  {
    id: "power-bi-dashboard",
    title: "Power BI Performance Dashboard",
    category: "Data Analytics & BI",
    description: "An interactive enterprise performance dashboard built using Power BI, DAX, and SQL to monitor organizational KPIs, track trends, and fuel data-driven decision-making.",
    highlights: [
      "Designed dynamic DAX formulas and measures for real-time KPI analysis",
      "Built multi-table relational data models linked to SQL backend sources",
      "Implemented interactive drill-through visualizations & executive summaries",
      "Enhanced business performance monitoring and reporting speed"
    ],
    tech: ["Power BI", "DAX", "SQL", "Data Modeling", "Data Cleaning"],
    gradient: "from-emerald-500 to-teal-600",
    badge: "Analytics Dashboard",
    github: "https://github.com/Bhuvimsd/Power-Bi",
    demo: "#"
  },
  {
    id: "stock-inventory-system",
    title: "Stock Inventory Monitoring System",
    category: "Python & Automation",
    description: "A Python-powered automated inventory management application that processes stock data from CSV files, detects inventory thresholds, and generates restock reports.",
    highlights: [
      "Automated batch processing and analytics of raw CSV stock records",
      "Dynamic threshold detection to immediately flag low-stock SKUs",
      "Automated restock report generation preventing critical stockouts",
      "Optimized data workflows saving administrative tracking time"
    ],
    tech: ["Python", "Data Processing", "File I/O Automation", "CSV Analytics"],
    gradient: "from-purple-500 to-indigo-600",
    badge: "Python Automation",
    github: "https://github.com/Bhuvimsd/Stock-Inventory-Monitoring-System",
    demo: "#"
  }
];

export const experienceData = [
  {
    role: "Full-Stack Developer Intern",
    company: "Calanjiyam Technologies",
    location: "Erode, Tamil Nadu",
    period: "Nov 2023 – Dec 2023",
    type: "Internship",
    description: "Developed an Invoice Management System for automated invoice generation, client tracking, and financial record management.",
    points: [
      "Engineered frontend interfaces and responsive forms using HTML, JavaScript, and jQuery",
      "Integrated PHP backend scripts with MySQL databases for secure record storage and retrieval",
      "Collaborated on end-to-end SDLC phases from requirements gathering to testing & deployment"
    ],
    skills: ["HTML", "JavaScript", "jQuery", "PHP", "MySQL", "SDLC"]
  }
];

export const educationData = [
  {
    degree: "B.E. in Computer Science and Engineering",
    institution: "K.S. Rangasamy College of Technology",
    period: "2021 – 2025",
    grade: "GPA: 7.5 / 10",
    status: "Completed / Graduating",
    highlights: [
      "Focused on Data Structures, Algorithms, Database Systems, Full-Stack Development, and AI",
      "Active participant in technical symposiums and university tech initiatives"
    ]
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Sri Raghavendra Matric Hr Sec School",
    period: "2020 – 2021",
    grade: "81.58%",
    status: "Completed",
    highlights: ["Mathematics, Physics, Chemistry, and Computer Science specialization"]
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "Sri Raghavendra Matric Hr Sec School",
    period: "2018 – 2019",
    grade: "75.00%",
    status: "Completed",
    highlights: ["Foundational academics with strong aptitude in mathematics and sciences"]
  }
];

export const certificationsData = [
  {
    title: "Data Analytics Training Program",
    issuer: "QSpiders",
    duration: "4 Months",
    icon: "BarChart3",
    tag: "Data Analytics",
    description: "Comprehensive 4-month intensive training covering SQL, Data Analytics, BI tools, and data modeling pipelines."
  },
  {
    title: "Introduction to AI & Generative AI in Practice",
    issuer: "Microsoft & SoloLearn",
    duration: "Certified",
    icon: "Bot",
    tag: "Artificial Intelligence",
    description: "Practical implementations of Generative AI, Large Language Models (LLMs), prompt crafting, and AI integrations."
  },
  {
    title: "Oracle SQL Basics & Intermediate Relational Database SQL",
    issuer: "Coursera",
    duration: "Certified",
    icon: "Database",
    tag: "Databases & SQL",
    description: "Relational database design, complex multi-table joins, subqueries, indexing, and performance queries."
  },
  {
    title: "Fundamentals of Python Programming",
    issuer: "Infosys Springboard",
    duration: "Certified",
    icon: "FileCode2",
    tag: "Python",
    description: "Core Python programming, object-oriented concepts, data structures, and algorithmic problem solving."
  }
];

export const extracurricularsData = [
  {
    role: "Coordinator",
    organization: "ASCII Association",
    type: "Leadership & Organization",
    description: "Organized technical and non-technical events, coordinated student teams, and ensured seamless event logistics and execution."
  },
  {
    role: "Video Editing & Digital Media Team",
    organization: "RangUtsav '24",
    type: "Creative & Media",
    description: "Created high-impact promotional video content, motion graphics, and contributed to event digital marketing campaigns."
  }
];
