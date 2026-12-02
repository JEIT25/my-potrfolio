export const profileData = {
  name: "Jerold M. Amora",
  fullName: "Jerold Micarandayo Amora",
  role: "Full-Stack Developer",
  degree: "BS in Information Technology",
  honors: "Cum Laude",
  age: 23,
  email: "jerold.amora@gmail.com",
  alternateEmail: "jeroldash.amora@gmail.com",
  location: "Philippines",
  bio: "I build web systems people can count on, from the pages they see to the services that keep them running.",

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
      period: "September 7, 2026 – December 31, 2026",
      duration: "3 months, 25 days",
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
      problemSolved: "Stops proxy attendance, where one person scans for another or a student scans from outside the room. When students scan on their own phones, a location check confirms they are within 25 meters of the instructor. QR scanning also replaces slow manual roll calls in classrooms and campus events.",
      architectureSummary: "Three parts work together: a scanning page on the student's phone, a main system that manages accounts and saves attendance, and a separate checker that decides whether each scan is genuine. For every student self-scan, the checker measures how far the student is from the instructor and whether the same phone has already been used for another student. Genuine scans are saved right away. Suspicious ones are blocked and logged for review.",
      description: "An attendance monitoring system built for Caraga State University, Cabadbaran Campus. Instructors can scan student QR codes, or students can scan a class QR code themselves, and a machine learning model flags suspicious scans. It generates attendance and anomaly reports in the school's existing document formats."
    },
    {
      id: "mis-support-portal",
      systemName: "FixIT: Helpdesk and Support System",
      category: "Full-Stack Web Application",
      url: "https://frontend-it-helpdesk-ticketing-syst.vercel.app/",
      repoUrl: "https://github.com/JEIT25",
      tech: ["Vue 3", "Laravel REST API", "PostgreSQL", "Pinia", "Tailwind CSS"],
      problemSolved: "Replaces scattered walk-in and chat requests with one ticketing system that records every request and limits what each user role can do.",
      architectureSummary: "Users work in a Vue 3 web app connected to a Laravel back end. Access depends on role (Employees, IT Agents, or Administrators), and every ticket moves through six set stages until it is resolved.",
      description: "An IT helpdesk system where requests move through six ticket stages, are sorted into priority levels with response-time targets, and can include file attachments of up to 10 MB and private technician notes."
    }
  ],

  specificationMatrix: [
    {
      domain: "Frontend Development",
      caption: "Building the pages and interfaces that users see and use.",
      items: ["Vue.js (Vue 3 / Composition API)", "Nuxt", "Tailwind CSS", "JavaScript (ES6+) / TypeScript", "HTML5 & Semantic CSS3", "Pinia & Vue Router"]
    },
    {
      domain: "Backend and Machine Learning",
      caption: "Building the services that handle data, logins, and anomaly detection.",
      items: ["Laravel", "NestJS", "PHP", "Python", "Flask", "Isolation Forest ML", "RESTful API Architecture"]
    },
    {
      domain: "Databases and Hosting",
      caption: "Designing databases and hosting web applications.",
      items: ["PostgreSQL", "MySQL", "Nginx", "Cloudflare", "Railway", "Vercel", "Supabase", "Git / GitHub"]
    },
    {
      domain: "Hardware and Networking",
      caption: "Computer servicing, diagnostics, and structured network cabling.",
      items: ["PC Assembly & Diagnostics", "OS Installation (Windows / Linux)", "Computer Hardware Disassembly", "LAN Structured Cabling (TCP/IP, DHCP, DNS)", "TESDA CSS NC II Certified"]
    }
  ],

  education: [
    {
      degree: "BS in Information Technology",
      institution: "Caraga State University, Cabadbaran Campus (CSUCC)",
      period: "2022 – 2026",
      honor: "Cum Laude",
      details: "Focused on full-stack web development and relational databases. Capstone project: a QR-based attendance system that uses Isolation Forest anomaly detection to flag suspicious scans."
    },
    {
      degree: "Senior High School – TVL-ICT (Computer System Servicing)",
      institution: "Candelaria Institute of Technology - Cabadbaran, Inc.",
      period: "2020 – 2022",
      honor: "With Honors",
      details: "Technical-vocational training in computer hardware assembly, operating system installation, network cabling, and TESDA CSS NC II competency standards."
    }
  ],

  certificates: [
    {
      id: "cert-tesda",
      year: "2025",
      date: "August 19, 2025",
      issuer: "TESDA",
      fullIssuer: "Technical Education and Skills Development Authority (Philippines)",
      title: "Computer System Servicing NC II (COC 1)",
      competency: "PC hardware assembly, OS installation, and systems configuration",
      verifyUrl: "Official TESDA Registry",
      imagePath: "/certificates/cert-tesda.png",
      description: "National Certificate II qualification for COC 1 (Install and Configure Computer Systems), covering PC hardware assembly, diagnostics, and operating system installation."
    },
    {
      id: "cert-mis-ojt",
      year: "2025",
      date: "December 22, 2025",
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
      date: "July 11, 2025",
      issuer: "Meta (Coursera)",
      fullIssuer: "Meta (via Coursera)",
      title: "Version Control (Git & GitHub)",
      competency: "Branching, pull requests, and merge conflict resolution",
      verifyUrl: "https://coursera.org/verify/ZWZ2HI53A9Y1",
      certNumber: "ZWZ2HI53A9Y1",
      imagePath: "/certificates/cert-git.png",
      description: "Covers Git command-line use, branching, pull request reviews, resolving merge conflicts, and working with others on shared code."
    },
    {
      id: "cert-udemy",
      year: "2024",
      date: "August 26, 2024",
      issuer: "Udemy",
      fullIssuer: "Udemy (Instructor: Piotr Jura)",
      title: "Master Laravel, Vue 3 & Inertia (VILT Stack)",
      competency: "Full-stack Laravel APIs, Vue 3, and login authentication",
      verifyUrl: "https://ude.my/UC-a9838473-22a9-4a2c-b7f0-29d3bc925773",
      certNumber: "UC-a9838473-22a9-4a2c-b7f0-29d3bc925773",
      imagePath: "/certificates/cert-udemy.png",
      description: "Covers building full-stack applications with Laravel, Vue 3, and Inertia.js, including user authorization."
    },
    {
      id: "cert-js",
      year: "2024",
      date: "August 16, 2024",
      issuer: "Meta (Coursera)",
      fullIssuer: "Meta (via Coursera)",
      title: "Programming with JavaScript",
      competency: "Modern JavaScript, DOM manipulation, and unit testing with Jest",
      verifyUrl: "https://coursera.org/verify/KMVOLI7V7WI7",
      certNumber: "KMVOLI7V7WI7",
      imagePath: "/certificates/cert-js.png",
      description: "Covers core and advanced JavaScript, including functional and object-oriented programming, promises, DOM manipulation, and unit testing."
    },
    {
      id: "cert-frontend",
      year: "2024",
      date: "July 19, 2024",
      issuer: "Meta (Coursera)",
      fullIssuer: "Meta (via Coursera)",
      title: "Introduction to Front-End Development",
      competency: "Semantic HTML5, responsive CSS layouts, and user interface components",
      verifyUrl: "https://coursera.org/verify/H6UKDMT3GEK4",
      certNumber: "H6UKDMT3GEK4",
      imagePath: "/certificates/cert-frontend.png",
      description: "Covers core web technologies, responsive layouts, accessibility basics, and how browsers display web pages."
    }
  ],

  languages: [
    { name: "Bisaya", proficiency: "Native" },
    { name: "Filipino", proficiency: "Fluent" },
    { name: "English", proficiency: "Professional Working" }
  ]
}

