export const portfolioData = {
  personalInfo: {
    name: "Sakshi Bhagat",
    role: "Full Stack Developer / SDE",
    company: "Onesmarter Inc.",
    companyRole: "Jr. Programmer",
    location: "Pune District, Maharashtra, India (Remote OH, USA)",
    email: "sakshibhagat8390@gmail.com",
    phone: "+91 7823050260",
    linkedin: "https://www.linkedin.com/in/sakshi-bhagat-a6753a261/",
    github: "https://github.com/sakshib03",
    status: "Open to Work / Full Stack Developer @ Onesmarter Inc",
    summary: "Full Stack Developer & Software Engineer with 1+ year of experience specializing in React Native, React.js, Node.js, Express.js, PostgreSQL, and JavaScript, with Python as secondary backend technology. Experienced in building multi-store quick-commerce platforms, AI-powered mobile & web apps, and RESTful microservices with strong skills in UI development, API design, state management, and performance optimization."
  },
  stats: [
    { label: "Experience", value: "1+ Year", icon: "fa-briefcase" },
    { label: "Full Stack & Mobile", value: "Node + React", icon: "fa-layer-group" },
    { label: "B.E. Academic CGPA", value: "9.05 / 10", icon: "fa-graduation-cap" },
    { label: "Scholarship", value: "Lila Poonawalla", icon: "fa-award" }
  ],
  experience: [
    {
      id: "onesmarter-jr",
      title: "Jr. Programmer",
      company: "Onesmarter Inc.",
      location: "Ohio, United States (Remote)",
      period: "Jun 2025 - Present",
      type: "Full-time",
      skills: ["React.js", "React Native", "Node.js", "Express.js", "PostgreSQL", "Python", "Tailwind CSS", "MSSQL", "Encryption / Decryption"],
      bullets: [
        "Worked on React.js, React Native, and Python backend microservices, including secure file encryption/decryption processes.",
        "Developing scalable full-stack applications with Node.js, Express.js, and PostgreSQL for relational data management.",
        "Collaborated with remote US engineering teams to optimize frontend state management, REST API architecture, and database query latency."
      ]
    },
    {
      id: "onesmarter-trainee",
      title: "Jr. Programmer Trainee",
      company: "Onesmarter Inc.",
      location: "Ohio, United States (Remote)",
      period: "Dec 2024 - May 2025",
      type: "Full-time Internship",
      skills: ["Batch Scripting", "Django REST Framework", "JavaScript", "Python", "MSSQL", "PostgreSQL"],
      bullets: [
        "Built RESTful microservices using Django REST Framework and Node.js for seamless web and mobile client communication.",
        "Developed automated batch scripts and database utility routines for server maintenance and database querying.",
        "Contributed to cross-platform mobile UI components using React Native and Tailwind design principles."
      ]
    }
  ],
  projects: [
    {
      id: "quick-commerce",
      title: "Quick-Commerce Application",
      category: "Full Stack",
      company: "Multi-Store Platform Project",
      tech: ["React Native", "Node.js", "Express.js", "PostgreSQL", "REST API"],
      badge: "Featured Full Stack Platform",
      metrics: "Multi-Store RBAC & Order Fulfillment",
      description: "Developing a multi-store quick-commerce platform that combines daily essentials shopping with role-based access for customers, store managers, staff, delivery partners and administrators.",
      highlights: [
        "Developing a multi-store quick-commerce platform combining daily essentials shopping with role-based access control (RBAC).",
        "Enabling role-based access for customers, store managers, staff, delivery partners, and administrators.",
        "Enabling store-specific inventory management, centralized oversight, and streamlined order-to-delivery operations.",
        "Architecting RESTful APIs using Node.js & Express.js backed by PostgreSQL for high-concurrency relational data storage."
      ]
    },
    {
      id: "learning-buddy",
      title: "Learning Buddy - AI Kids Learning App",
      category: "AI & Mobile",
      company: "Onesmarter Inc.",
      tech: ["React Native", "AI Chatbot", "Interactive Games & Quizzes", "Parent Dashboard", "Python Backend"],
      badge: "Industry Project",
      metrics: "60% Reduction in manual monitoring effort",
      description: "Developed an AI-powered kids learning app with age-appropriate chatbot, interactive games, and quizzes, combined with a parent dashboard built in React Native for real-time child progress tracking and reducing manual monitoring effort by 60%.",
      highlights: [
        "Developed an interactive age-adaptive chatbot interface for early childhood learning.",
        "Built real-time child progress tracking dashboard in React Native for parents.",
        "Reduced manual parent monitoring effort by 60% with automated learning analytics."
      ]
    },
    {
      id: "one-ai",
      title: "One AI - DB Chatbot",
      category: "AI & Database",
      company: "Onesmarter Inc.",
      tech: ["Ollama", "LangChain", "OpenAI APIs", "MSSQL Server", "Python"],
      badge: "Industry AI Project",
      metrics: "80% Faster data lookup time",
      description: "Developed an AI chatbot using Ollama, LangChain, and OpenAI, enabling real-time querying of MSSQL Server, reducing manual data lookup time by 80% and improving accuracy of responses.",
      highlights: [
        "Integrated Ollama & LangChain to parse complex business queries into SQL syntax.",
        "Reduced manual database lookup time by 80% while improving response accuracy.",
        "Implemented enterprise security layers around database query execution."
      ]
    },
    {
      id: "medlife-ai",
      title: "Medlife.AI - AI-Driven Healthcare Chat Assistance",
      category: "AI & Cross-Platform",
      company: "Onesmarter Inc.",
      tech: ["React Native", "React.js", "OpenAI APIs", "REST APIs", "Tailwind CSS"],
      badge: "Industry Healthcare Project",
      metrics: "50% Consultation workflow efficiency boost",
      description: "Created a cross-platform AI healthcare assistant using React Native, React.js, and OpenAI APIs, improving consultation workflow efficiency by 50%. Implemented optimized UI, secure API flows, and smooth mobile performance.",
      highlights: [
        "Built responsive web and mobile UIs using React.js and React Native.",
        "Integrated OpenAI APIs for intelligent medical symptom analysis and triage guidance.",
        "Improved healthcare provider consultation workflow efficiency by 50%."
      ]
    },
    {
      id: "wedding-ninja",
      title: "Wedding Ninjaa - Photography Service",
      category: "Web Apps",
      company: "Academic / Client Project",
      tech: ["React.js", "Interactive Gallery UI", "Tailwind CSS", "Performance Optimization"],
      badge: "Featured Web App",
      metrics: "40% Page load speed improvement",
      description: "Developed a responsive photography portfolio using React.js, improving page load speed by 40% and increasing visitor engagement. Designed an interactive gallery UI resulting in a smoother browsing experience for clients.",
      highlights: [
        "Improved page loading speed by 40% using lazy loading and asset optimizations.",
        "Created custom interactive gallery masonry UI resulting in higher visitor retention."
      ]
    },
    {
      id: "student-counseling",
      title: "Student Counseling & Record Management System",
      category: "Java Systems",
      company: "Academic Project",
      tech: ["Java", "Swing UI", "MySQL Database", "CRUD Architecture"],
      badge: "Academic System",
      metrics: "Streamlined Student Record Management",
      description: "Developed a Java based Student Counseling and Record Management System to streamline student data handling, track counseling sessions, and enhance academic support services through efficient record management and intuitive UI.",
      highlights: [
        "Engineered intuitive desktop UI for academic counselors and faculty members.",
        "Designed relational MySQL database schemas for secure record storage."
      ]
    }
  ],
  skills: {
    programming: [
      { name: "JavaScript (ES6+)", level: 94 },
      { name: "SQL (PostgreSQL / MySQL / MSSQL)", level: 90 },
      { name: "Python (Basic / Secondary)", level: 80 },
      { name: "Java", level: 85 }
    ],
    backend: [
      { name: "Node.js & Express.js (Primary)", level: 92 },
      { name: "PostgreSQL (Primary DB)", level: 90 },
      { name: "RESTful API Architecture", level: 94 },
      { name: "Python Backend (Secondary)", level: 80 },
      { name: "Django REST Framework", level: 78 }
    ],
    frameworks: [
      { name: "React.js", level: 94 },
      { name: "React Native", level: 92 },
      { name: "Tailwind CSS", level: 95 },
      { name: "ChakraUI", level: 85 },
      { name: "LangChain & Ollama", level: 84 }
    ],
    tools: [
      { name: "GitHub & Version Control", level: 90 },
      { name: "Expo (React Native)", level: 88 },
      { name: "Postman API Testing", level: 88 },
      { name: "Vercel / Deployment", level: 88 },
      { name: "Figma UI Design", level: 78 },
      { name: "OpenAI & LLM APIs", level: 85 }
    ],
    databases: [
      { name: "PostgreSQL (Primary)", level: 90 },
      { name: "MySQL", level: 85 },
      { name: "MSSQL Server", level: 84 }
    ],
    softSkills: [
      "Problem-Solving",
      "Ownership & Responsibility",
      "Quick Learning",
      "Team Collaboration",
      "Agile Workflow"
    ]
  },
  certifications: [
    {
      title: "Oracle Agentic AI Certified Foundations Associate",
      issuer: "Oracle",
      date: "Issued Aug 2026",
      skills: ["Agentic AI Development", "LLM Integration", "Autonomous Agents"],
      icon: "fa-brain"
    },
    {
      title: "SQL (Basic)",
      issuer: "HackerRank",
      date: "Issued Jul 2024",
      credentialId: "79768338C292",
      skills: ["SQL Database Queries"],
      icon: "fa-database"
    },
    {
      title: "Java (Basic)",
      issuer: "HackerRank",
      date: "Issued Jul 2024",
      skills: ["Object-Oriented Java"],
      icon: "fa-code"
    },
    {
      title: "Data Structure and Algorithm using Java",
      issuer: "NPTEL",
      date: "Issued Nov 2023",
      skills: ["Data Structures", "Algorithms", "Java"],
      icon: "fa-sitemap"
    },
    {
      title: "IEEE Professional Membership",
      issuer: "IEEE",
      date: "Issued Dec 2023",
      skills: ["Technical Innovation"],
      icon: "fa-microchip"
    }
  ],
  education: [
    {
      degree: "Bachelor of Computer Engineering (B.E.)",
      institution: "P. R. Pote Patil College of Engineering & Management, Amravati",
      period: "Aug 2022 – Jul 2025",
      grade: "CGPA: 9.05 / 10",
      gradeBadge: "Distinction (9.05 CGPA)",
      highlights: [
        "Specialized in Full Stack Web Development, Relational Databases, and Mobile Systems.",
        "Awarded the Lila Poonawalla Foundation Scholarship (2022 - 2025) for academic performance."
      ]
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "Government Polytechnic, Khamgaon",
      period: "Jul 2019 – Jul 2022",
      grade: "Grade: A (84.00%)",
      gradeBadge: "Grade: A (84%)",
      highlights: [
        "Core subjects: Programming in C/C++, Java, Data Structures, Database Systems.",
        "Graduated with Grade A top performance."
      ]
    }
  ],
  achievements: [
    {
      title: "Lila Poonawalla Foundation Scholarship",
      period: "2022 - 2025",
      description: "Awarded the Lila Poonawalla Foundation Scholarship for academic excellence during B.E."
    },
    {
      title: "HackerRank 3-Star Rating",
      period: "Active",
      description: "3-star rating on HackerRank in Python and Java programming algorithms."
    }
  ]
};
