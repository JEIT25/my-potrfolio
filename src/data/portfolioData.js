export const profileData = {
  name: "Jerold M. Amora",
  fullName: "Jerold Micarandayo Amora",
  role: "Full-Stack Developer",
  degree: "BS in Information Technology",
  honors: "Cum Laude",
  age: 23,
  email: "jerold.amora@gmail.com",
  alternateEmail: "jeroldash.amora@gmail.com",
  phone: "0970 676 9293",
  alternatePhone: "09243153866",
  location: "Cabadbaran City, Agusan del Norte, Philippines",
  bio: "I build web systems people can count on, from the Vue and Nuxt screens to the Laravel, NestJS, and Python services behind them.",

  socials: [
    { name: "GitHub", url: "https://github.com/JEIT25", handle: "github.com/JEIT25", icon: "Github" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/jerold-amora-26233727b/", handle: "linkedin.com/in/jerold-amora", icon: "Linkedin" },
    { name: "Email", url: "mailto:jerold.amora@gmail.com", handle: "jerold.amora@gmail.com", icon: "Mail" },
    { name: "Phone", url: "tel:09706769293", handle: "0970 676 9293", icon: "Phone" }
  ],

  experience: [
    {
      id: "csucc-lecturer",
      role: "Information Technology Lecturer",
      organization: "Caraga State University, Cabadbaran Campus",
      unit: "College of Engineering and Information Technology (CEIT)",
      period: "Sept 7, 2026 – Present",
      location: "Cabadbaran City, Agusan del Norte",
      summary: "Delivers undergraduate instruction in information technology, equipping students from business, hospitality, and engineering programs with the digital competencies required in a technology-driven world. Responsible for the design of course syllabi, laboratory instruction, and academic assessment.",
      responsibilities: [
        "Design and implement syllabi for seven sections of Living in the IT Era.",
        "Plan and administer laboratory activities and assessments that develop students' practical information technology skills.",
        "Manage academic records and coursework documentation, and apply Outcomes-Based Education (OBE) criteria to student grading across all sections."
      ],
      programs: [
        { code: "BSBA-MM", name: "Bachelor of Science in Business Administration major in Marketing Management" },
        { code: "BSBA-HRM", name: "Bachelor of Science in Business Administration major in Human Resource Management" },
        { code: "BSHM", name: "Bachelor of Science in Hospitality Management" },
        { code: "BSEE", name: "Bachelor of Science in Electrical Engineering" }
      ]
    },
    {
      id: "csucc-mis-intern",
      role: "MIS Office Intern (On-the-Job Training)",
      organization: "Caraga State University, Cabadbaran Campus",
      unit: "Management Information System (MIS) Office",
      period: "August 2025 – December 2025",
      badge: "486 Hours Completed",
      location: "Cabadbaran City, Agusan del Norte",
      certificateId: "cert-mis-ojt",
      summary: "Part of the Management Information System Office team dispatched to campus offices on request, providing on-site IT support during on-the-job training.",
      responsibilities: [
        "Responded to office requests for IT support, installing operating systems and software, resolving workstation issues, performing hardware disassembly and preventive maintenance, and running structured LAN cabling diagnostics."
      ]
    }
  ],

  projects: [
    {
      id: "capstone-attendance",
      systemName: "CSUCC QR Connect",
      category: "College Capstone Project",
      url: "https://csucc-qr-connect-frontend-neon.vercel.app/",
      repoUrl: "https://github.com/JEIT25",
      tech: ["Nuxt (Vue)", "NestJS API", "Python Flask (Isolation Forest)", "PostgreSQL", "Tailwind CSS"],
      problemSolved: "Eliminates proxy attendance fraud ('buddy punching') and manual roll-call bottlenecks in university classrooms and campus-wide assemblies.",
      architectureSummary: "Decoupled 3-tier architecture pairing a reactive Nuxt/Vue scanner client and NestJS REST API with an asynchronous Python Flask Isolation Forest microservice that evaluates Haversine geolocation distance, scan velocity, and device-fingerprint frequencies in real time.",
      description: "An intelligent attendance monitoring system built for CSU Cabadbaran Campus supporting configurable two-way QR workflows (instructor batch-scanning and student self-scanning) backed by real-time machine learning anomaly detection. It generates attendance and anomaly reports in the school's existing document formats."
    },
    {
      id: "mis-support-portal",
      systemName: "Smart IT Helpdesk & Support System (FixIT)",
      category: "Full-Stack Web Application",
      url: "https://frontend-it-helpdesk-ticketing-syst.vercel.app/",
      repoUrl: "https://github.com/JEIT25",
      tech: ["Vue 3", "Laravel REST API", "PostgreSQL", "Pinia", "Tailwind CSS"],
      problemSolved: "Replaces fragmented, untracked walk-in and chat-based IT support requests with an auditable, role-governed ticketing workflow.",
      architectureSummary: "SPA frontend built with Vue 3 Composition API and Pinia state management communicating with a stateless Laravel REST API, enforcing strict Role-Based Access Control (Employees, IT Agents, Administrators) and a 6-stage state machine for ticket resolution.",
      description: "A structured, role-aware IT helpdesk platform featuring a 6-stage automated ticket status lifecycle, priority SLA categorization, 10MB diagnostic file attachments, and internal technician notes."
    }
  ],

  specificationMatrix: [
    {
      index: "01",
      domain: "Frontend & UI Architecture",
      caption: "Reactive client applications, component systems & accessible interfaces",
      items: ["Vue.js (Vue 3 / Composition API)", "Nuxt", "Tailwind CSS", "JavaScript (ES6+) / TypeScript", "HTML5 & Semantic CSS3", "Pinia & Vue Router"]
    },
    {
      index: "02",
      domain: "Backend, APIs & Machine Learning",
      caption: "RESTful service design, authentication & anomaly detection microservices",
      items: ["Laravel", "NestJS", "PHP", "Python", "Flask", "Isolation Forest ML", "RESTful API Architecture"]
    },
    {
      index: "03",
      domain: "Data & Cloud Infrastructure",
      caption: "Relational schema modeling, Linux server administration & edge deployment",
      items: ["PostgreSQL", "MySQL", "Ubuntu LTS", "Nginx", "Cloudflare", "Railway", "Vercel", "Supabase", "Git / GitHub"]
    },
    {
      index: "04",
      domain: "Hardware & Network Engineering",
      caption: "Physical infrastructure servicing, diagnostics & structured cabling",
      items: ["PC Assembly & Diagnostics", "OS Deployment (Windows / Linux)", "Computer Hardware Disassembly", "LAN Structured Cabling (TCP/IP, DHCP, DNS)", "TESDA CSS NC II Certified"]
    }
  ],

  education: [
    {
      degree: "BS in Information Technology",
      institution: "Caraga State University - Cabadbaran Campus (CSUCC)",
      period: "2022 – 2026",
      honor: "Cum Laude",
      details: "Specialized in Full-Stack Web Systems, Relational Database Engineering, and Machine Learning integration (Isolation Forest anomaly detection) for campus enterprise systems."
    },
    {
      degree: "Senior High School – TVL-ICT (Computer System Servicing)",
      institution: "Candelaria Institute of Technology - Cabadbaran, Inc.",
      period: "2020 – 2022",
      honor: "With Honors",
      details: "Intensive technical-vocational training in computer hardware assembly, OS installation, enterprise network cabling, and TESDA CSS NC II competency standards."
    }
  ],

  certificates: [
    {
      id: "cert-tesda",
      year: "2025",
      date: "08/19/2025",
      issuer: "TESDA",
      fullIssuer: "Technical Education and Skills Development Authority (Philippines)",
      title: "Computer System Servicing NC II (COC 1)",
      competency: "PC Hardware Assembly, OS Deployment & Systems Configuration",
      verifyUrl: "Official TESDA Registry",
      imagePath: "/certificates/cert-tesda.png",
      description: "National Certificate II qualification for COC 1 Level (Install and Configure Computer Systems), verifying hands-on proficiency in PC hardware assembly, diagnostics, and operating system deployment."
    },
    {
      id: "cert-mis-ojt",
      year: "2025",
      date: "12/22/2025",
      issuer: "CSUCC MIS Office",
      fullIssuer: "Management Information System Office • Caraga State University (CSUCC)",
      title: "On-the-Job Training (OJT) Certificate of Completion",
      competency: "OS and Software Installation, Hardware Servicing, Network Cabling & Campus IT Support (486 Hours)",
      verifyUrl: "Official CSUCC MIS Office Record (486 Hours)",
      imagePath: "/certificates/cert-mis-ojt.png",
      description: "Completed 486 hours of practical training at the MIS Office, CSU Cabadbaran Campus under SIP Coordinator Engr. Ian Lester A. Romero, MIS Head Ryan O. Cuarez, MSIT, IT Chairperson Mary June M. Palima, MSIT, and Dean Engr. Blondie T. Sanchez."
    },
    {
      id: "cert-git",
      year: "2025",
      date: "07/11/2025",
      issuer: "Meta (Coursera)",
      fullIssuer: "Meta (via Coursera)",
      title: "Version Control (Git & GitHub)",
      competency: "Branching Workflows, Pull Requests, Merge Resolution & CI Collaboration",
      verifyUrl: "https://coursera.org/verify/ZWZ2HI53A9Y1",
      certNumber: "ZWZ2HI53A9Y1",
      imagePath: "/certificates/cert-git.png",
      description: "Git command-line workflows, repository branching strategies, pull request reviews, merge conflict resolution, and collaborative software engineering."
    },
    {
      id: "cert-udemy",
      year: "2024",
      date: "08/26/2024",
      issuer: "Udemy",
      fullIssuer: "Udemy (Instructor: Piotr Jura)",
      title: "Master Laravel, Vue 3 & Inertia (VILT Stack)",
      competency: "Full-Stack Laravel APIs, Vue Composition API & Stateful Authentication",
      verifyUrl: "https://ude.my/UC-a9838473-22a9-4a2c-b7f0-29d3bc925773",
      certNumber: "UC-a9838473-22a9-4a2c-b7f0-29d3bc925773",
      imagePath: "/certificates/cert-udemy.png",
      description: "Comprehensive VILT stack application engineering covering Laravel backend architecture, Vue 3 Composition API, Inertia.js, and policy-based authorization."
    },
    {
      id: "cert-js",
      year: "2024",
      date: "08/16/2024",
      issuer: "Meta (Coursera)",
      fullIssuer: "Meta (via Coursera)",
      title: "Programming with JavaScript",
      competency: "Asynchronous JS, ES6+ Modules, DOM Manipulation & Unit Testing with Jest",
      verifyUrl: "https://coursera.org/verify/KMVOLI7V7WI7",
      certNumber: "KMVOLI7V7WI7",
      imagePath: "/certificates/cert-js.png",
      description: "Core and advanced JavaScript engineering including functional and object-oriented paradigms, asynchronous promises, DOM manipulation, and unit testing."
    },
    {
      id: "cert-frontend",
      year: "2024",
      date: "07/19/2024",
      issuer: "Meta (Coursera)",
      fullIssuer: "Meta (via Coursera)",
      title: "Introduction to Front-End Development",
      competency: "Semantic HTML5, Responsive CSS Grid/Flexbox & UI Component Architecture",
      verifyUrl: "https://coursera.org/verify/H6UKDMT3GEK4",
      certNumber: "H6UKDMT3GEK4",
      imagePath: "/certificates/cert-frontend.png",
      description: "Core web technologies, responsive layout engineering, accessibility fundamentals, and modern browser rendering pipelines."
    }
  ],

  languages: [
    { name: "Bisaya", proficiency: "Native" },
    { name: "Filipino", proficiency: "Fluent" },
    { name: "English", proficiency: "Professional Working" }
  ]
}

