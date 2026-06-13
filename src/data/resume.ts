// Single source of truth for all portfolio content.
// Update this file to change anything that appears on the site.

export const personal = {
  name: "Thavamurugan M",
  initials: "TM",
  title: "Junior Developer | GIS & Web Application Developer",
  tagline:
    "GIS web applications, workflow automation, and AI-integrated tools for enterprise spatial data.",
  location: "Pallavaram, Chennai, India",
  email: "thavamuruganmariselvam@gmail.com",
  phone: "+91 6374676042",
  resumeUrl: "/Thavamurugan_M_Resume.pdf",
  profileImage: "/images/profile.jpg",
  aboutImageLight: "/images/profile-about-light.jpg",
  aboutImageDark: "/images/profile-about-dark.jpg",
  social: {
    github: "https://github.com/Thava7177",
    linkedin: "https://www.linkedin.com/in/thavamurugan-m-aaaa43314",
    hackerrank: "https://www.hackerrank.com/profile/thavamurugan7177",
    email: "mailto:thavamuruganmariselvam@gmail.com",
  },
};

export const summary = `Results-driven Junior Developer with hands-on experience in GIS web application
development, workflow automation, and spatial data solutions. Proficient in building and
deploying utility network management tools using modern web stacks. Skilled in n8n
automation, Smallworld GIS, AI-integrated workflows, and full-stack web development —
passionate about delivering scalable, real-world solutions for enterprise clients.`;

export const careerObjective = `Computer Science postgraduate (M.Sc) who moved from academic
full-stack projects into a production GIS engineering role within months of graduating.
Currently focused on utility network management platforms, geospatial tooling, and pairing
AI-assisted workflows with everyday automation — while continuing to grow across the full
web stack.`;

export const stats = [
  { label: "Professional Role", value: "Junior Developer" },
  { label: "Focus Area", value: "GIS & Automation" },
  { label: "M.Sc Computer Science", value: "80.93%" },
  { label: "HackerRank Python", value: "5★ Gold" },
];

export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Junior Developer — GIS & Web Application Developer",
    company: "RedPlanet Spatial Solutions (India) Pvt. Ltd.",
    location: "Kottivakkam OMR, Chennai",
    period: "June 2025 – Present",
    current: true,
    highlights: [
      "Developed and maintained GIS-based web applications for utility network management, enabling public hosting and geospatial data visualization.",
      "Built workflow automations using n8n for Outlook Mail integration, streamlining team communication and notification pipelines.",
      "Developed a Role-Based AI (ROG-based AI) system integrated into existing workflows to handle client-specific query routing and intelligent responses.",
      "Worked with Smallworld Magik CIM Export to extract and process utility network data per client requirements, ensuring accurate spatial data delivery.",
      "Implemented ICP (Incremental Change Package) logic in CIM Export workflows, supporting client-driven configuration management.",
      "Designed and integrated a geospatial sketching tool into the GIS web application, enabling field teams to annotate and draw directly on maps.",
      "Collaborated closely with the GIS team and cross-functional stakeholders to gather requirements and deliver solutions on schedule.",
    ],
  },
];

export interface SkillCategory {
  category: string;
  items: string[];
}

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Python", "C++", "Java", "JavaScript"],
  },
  {
    category: "Web Development",
    items: ["HTML", "CSS", "Bootstrap", "React", "Django", "FastAPI", "REST APIs"],
  },
  {
    category: "GIS & Spatial",
    items: ["Smallworld Magik", "CIM Export", "ICP Logic", "MapLibre GL", "PostGIS", "GIS Web Hosting"],
  },
  {
    category: "Automation & AI",
    items: ["n8n Workflow Automation", "Outlook Mail Integration", "AI / LLM Integration", "Role-Based Query Routing"],
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL"],
  },
  {
    category: "Libraries & Data Tools",
    items: ["Pandas", "NumPy", "Rapidfuzz"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git & GitHub", "Docker", "VS Code"],
  },
  {
    category: "Soft Skills",
    items: ["Problem-Solving", "Team Collaboration", "Quick Learner", "Adaptability"],
  },
];

export interface Project {
  title: string;
  description: string;
  tech: string[];
  category: "Professional" | "Personal";
  github?: string;
  live?: string;
  confidential?: boolean;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "GIS Web Application — Public Hosting & Sketching Tool",
    description:
      "Built and deployed a web-based GIS application for utility network management, with a geospatial sketching tool that lets field engineers draw and annotate features directly on the map. Hosted publicly with role-based access control.",
    tech: ["React", "MapLibre GL", "FastAPI", "PostgreSQL", "PostGIS"],
    category: "Professional",
    confidential: true,
    featured: true,
  },
  {
    title: "n8n Workflow Automation — Outlook Mail Integration",
    description:
      "Automated email notification and communication pipelines using n8n, reducing manual effort and improving team response time for project updates and alerts.",
    tech: ["n8n", "Microsoft Outlook API", "REST"],
    category: "Professional",
    confidential: true,
    featured: true,
  },
  {
    title: "Role-Based AI (ROG-Based AI) Integration",
    description:
      "Developed a role-oriented AI assistant embedded in internal workflows to intelligently route queries and provide context-aware responses to different user roles.",
    tech: ["Python", "AI / LLM", "REST APIs"],
    category: "Professional",
    confidential: true,
    featured: true,
  },
  {
    title: "Smallworld Magik CIM Export with ICP Logic",
    description:
      "Implemented CIM Export processes per client specifications with Incremental Change Package (ICP) logic, ensuring efficient, delta-based delivery of utility network changes.",
    tech: ["Smallworld Magik", "GIS", "CIM", "ICP"],
    category: "Professional",
    confidential: true,
  },
  {
    title: "E-Commerce Website",
    description:
      "Full-stack e-commerce platform where users can register, browse products, and make purchases — built to simulate a real-world shopping platform end to end.",
    tech: ["HTML", "CSS", "Bootstrap", "Django", "MySQL"],
    category: "Personal",
    featured: true,
  },
  {
    title: "Gamers Community with Suggestion",
    description:
      "A gaming recommendation platform that filters the best games for players and includes a real-time chat feature so users can connect and discuss, powered by a fuzzy-matching suggestion engine.",
    tech: ["HTML", "CSS", "Bootstrap", "Django", "Rapidfuzz"],
    category: "Personal",
    featured: true,
  },
  {
    title: "Banking System",
    description:
      "A simple banking system supporting account creation, deposits, withdrawals, and account deletion — built to practice real-world CRUD operations and database connectivity.",
    tech: ["Python", "MySQL"],
    category: "Personal",
  },
  {
    title: "Gaming Blog Website",
    description:
      "A static gaming web UI showcasing game collections with a visually rich, responsive, and clean design.",
    tech: ["HTML", "CSS", "Bootstrap"],
    category: "Personal",
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  image?: string;
}

export const education: EducationItem[] = [
  {
    degree: "M.Sc Computer Science",
    institution: "KG College of Arts and Science",
    period: "2023 – 2025",
    score: "CGPA: 80.93%",
  },
  {
    degree: "B.Sc Computer Science",
    institution: "The Maruthupandiyar Institutions",
    period: "2020 – 2023",
    score: "Excellent, A+ Grade (CGPA: 79.95%)",
    image: "/certificates/bsc-degree.jpg",
  },
];

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
  image?: string;
}

export const certifications: Certification[] = [
  {
    title: "Python (Basic) — 5-Star Gold Badge",
    issuer: "HackerRank",
    date: "June 2024",
    description: "Completed the Python Skill Assessment with a 5-Star Gold Badge.",
  },
  {
    title: "SQL (Basic) — Certificate of Accomplishment",
    issuer: "HackerRank",
    date: "January 2025",
    description: "Cleared the SQL Skill Assessment with a 3-Star Bronze Badge in MySQL.",
    image: "/certificates/hackerrank-sql.jpg",
  },
  {
    title: "C++ — 3-Star Bronze Badge",
    issuer: "HackerRank",
    date: "2024",
    description: "Achieved a 3-Star Bronze Badge in C++ for consistent coding performance.",
  },
  {
    title: "Computer Hardware & Networking",
    issuer: "Bharathidasan University (IECD) — SULTS",
    date: "September 2023",
    description: "Certificate Programme in Computer Hardware & Networking — First Class (195/300).",
    image: "/certificates/hardware-networking.jpg",
  },
  {
    title: "Programming in C",
    issuer: "Bharathidasan University (IECD) — SULTS",
    date: "Feb / March 2016",
    description: "Certificate in C Programming, under the School-University-Industry-Tie-Up Scheme — First Class.",
    image: "/certificates/programming-c.jpg",
  },
  {
    title: "Programming Techniques",
    issuer: "Bharathidasan University (IECD) — SULTS",
    date: "February 2015",
    description: "Certificate in Programming Techniques, under the School-University-Industry-Tie-Up Scheme — First Class (189/300).",
    image: "/certificates/programming-techniques.jpg",
  },
  {
    title: "Diploma in Desktop Publishing",
    issuer: "CCS Computer Education",
    date: "2015 – 2016",
    description: "CorelDraw, PageMaker & Photoshop — passed with 98%, First Class.",
    image: "/certificates/desktop-publishing.jpg",
  },
  {
    title: "Workshop on Internet of Things",
    issuer: "Roborian, Maruthu Pandiyar College",
    date: "February 2023",
    description: "Certificate of Participation for a two-day hands-on workshop on the Internet of Things.",
    image: "/certificates/iot-workshop.jpg",
  },
];

export const nav = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];
