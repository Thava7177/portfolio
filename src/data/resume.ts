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
  aboutImage: "/images/about-portrait.jpg",
  // Shown in the hero "feature inspector" card and the location widget.
  coordinates: { lat: 12.9675, lng: 80.1491 },
  timezone: "Asia/Kolkata",
  available: true,
  roles: ["GIS web apps", "workflow automation", "AI-powered tools", "full-stack products"],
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
  summary?: string;
  highlights: string[];
  stack?: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Junior Developer — GIS & Web Application Developer",
    company: "RedPlanet Spatial Solutions (India) Pvt. Ltd.",
    location: "Kottivakkam OMR, Chennai",
    period: "June 2025 – Present",
    current: true,
    summary:
      "Building GIS platforms, spatial data pipelines, and AI-assisted automation for enterprise utility-network clients.",
    stack: ["React", "MapLibre GL", "FastAPI", "PostGIS", "Smallworld Magik", "n8n", "Jenkins", "Linux", "Python", "LLMs"],
    highlights: [
      "Developed and maintained GIS-based web applications for utility network management, including public hosting, geospatial data visualization and a sketching tool that lets field teams annotate and draw directly on maps.",
      "Built workflow automations using n8n for Outlook Mail integration, streamlining team communication and notification pipelines.",
      "Developed a Role-Based AI (RAG-based AI) system integrated into existing workflows to handle client-specific query routing and intelligent responses.",
      "Worked with Smallworld Magik CIM Export to extract and process utility network data per client requirements, ensuring accurate spatial data delivery.",
      "Implemented ICP logic in CIM Export workflows, correctly handling connections that carry more than two circuits so multi-circuit connectivity is exported accurately for each client.",
      "Built EO Tracing and PNI Tracing in the GIS web application, delivering fiber-level network tracing so users can follow a connection strand by strand.",
      "Set up Jenkins automation to test and deploy the web application on Linux servers, stopping the old instances and bringing the new ones up automatically.",
      "Provide ongoing maintenance and support for Smallworld (SW) applications: fixing issues, handling client requests and keeping production environments stable.",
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
    items: ["Smallworld Magik", "CIM Export", "ICP (Multi-Circuit) Logic", "Fiber Network Tracing", "MapLibre GL", "PostGIS", "GIS Web Hosting"],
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
    items: ["Pandas", "NumPy", "RapidFuzz"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git & GitHub", "Jenkins CI/CD", "Linux", "Docker", "VS Code"],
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
  /** Which generated illustration to show on the project card. */
  visual:
    | "map"
    | "trace"
    | "flow"
    | "deploy"
    | "ai"
    | "cim"
    | "support"
    | "shop"
    | "game"
    | "bank"
    | "blog";
}

export const projects: Project[] = [
  {
    title: "GIS Web Application — Public Hosting & Sketching Tool",
    visual: "map",
    description:
      "Built and deployed a web-based GIS application for utility network management, with a geospatial sketching tool that lets field engineers draw and annotate features directly on the map. Hosted publicly with role-based access control.",
    tech: ["React", "MapLibre GL", "FastAPI", "PostgreSQL", "PostGIS"],
    category: "Professional",
    confidential: true,
    featured: true,
  },
  {
    title: "EO Tracing & PNI Tracing — Fiber-Level Network Tracing",
    visual: "trace",
    description:
      "Built EO Tracing and PNI Tracing into the GIS web application, giving users fiber-level tracing across the network. Select a feature and follow its connectivity strand by strand, through every splice and connection point, right on the map.",
    tech: ["React", "MapLibre GL", "FastAPI", "PostGIS", "Network Tracing"],
    category: "Professional",
    confidential: true,
    featured: true,
  },
  {
    title: "n8n Workflow Automation — Outlook Mail Integration",
    visual: "flow",
    description:
      "Automated email notification and communication pipelines using n8n, reducing manual effort and improving team response time for project updates and alerts.",
    tech: ["n8n", "Microsoft Outlook API", "REST"],
    category: "Professional",
    confidential: true,
    featured: true,
  },
  {
    title: "Jenkins CI/CD — Automated Testing & Linux Deployment",
    visual: "deploy",
    description:
      "Built a Jenkins pipeline that tests and deploys the GIS web application to Linux servers. Each release runs the tests, stops the old instances and brings up the new ones automatically, so deployments are repeatable and need no manual steps.",
    tech: ["Jenkins", "Linux", "Shell", "CI/CD", "Automated Testing"],
    category: "Professional",
    confidential: true,
    featured: true,
  },
  {
    title: "Role-Based AI (RAG-Based AI) Integration",
    visual: "ai",
    description:
      "Developed a role-oriented AI assistant embedded in internal workflows to intelligently route queries and provide context-aware responses to different user roles.",
    tech: ["Python", "AI / LLM", "RAG", "REST APIs"],
    category: "Professional",
    confidential: true,
    featured: true,
  },
  {
    title: "Smallworld Magik CIM Export with ICP Logic",
    visual: "cim",
    description:
      "Implemented CIM Export processes per client specifications, including ICP logic for connections that carry more than two circuits, so complex multi-circuit connectivity is exported accurately.",
    tech: ["Smallworld Magik", "GIS", "CIM", "ICP"],
    category: "Professional",
    confidential: true,
  },
  {
    title: "Smallworld Application Maintenance & Support",
    visual: "support",
    description:
      "Ongoing maintenance and support for Smallworld (SW) applications in production: investigating and fixing issues, handling client change requests, and keeping utility-network environments stable and up to date.",
    tech: ["Smallworld Magik", "GIS", "Production Support"],
    category: "Professional",
    confidential: true,
  },
  {
    title: "E-Commerce Website",
    visual: "shop",
    description:
      "Full-stack e-commerce platform where users can register, browse products, and make purchases — built to simulate a real-world shopping platform end to end.",
    tech: ["HTML", "CSS", "Bootstrap", "Django", "MySQL"],
    category: "Personal",
    featured: true,
  },
  {
    title: "Gamers Community with Suggestion",
    visual: "game",
    description:
      "A gaming recommendation platform that filters the best games for players and includes a real-time chat feature so users can connect and discuss, powered by a fuzzy-matching suggestion engine.",
    tech: ["HTML", "CSS", "Bootstrap", "Django", "RapidFuzz"],
    category: "Personal",
    featured: true,
  },
  {
    title: "Banking System",
    visual: "bank",
    description:
      "A simple banking system supporting account creation, deposits, withdrawals, and account deletion — built to practice real-world CRUD operations and database connectivity.",
    tech: ["Python", "MySQL"],
    category: "Personal",
  },
  {
    title: "Gaming Blog Website",
    visual: "blog",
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
    score: "Score: 80.93%",
  },
  {
    degree: "B.Sc Computer Science",
    institution: "The Maruthupandiyar Institutions",
    period: "2020 – 2023",
    score: "Score: 79.95% · A+ Grade (Excellent)",
    image: "/certificates/bsc-degree.jpg",
  },
];

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
  image?: string;
  /** Public verification link (e.g. HackerRank certificate or profile). */
  url?: string;
}

export const certifications: Certification[] = [
  {
    title: "Python (Basic) — 5-Star Gold Badge",
    issuer: "HackerRank",
    date: "June 2024",
    description: "Verified Python (Basic) certificate, plus a 5-Star Gold Badge in Python.",
    url: "https://www.hackerrank.com/certificates/a6bec6cb6b58",
  },
  {
    title: "SQL (Basic) — Certificate of Accomplishment",
    issuer: "HackerRank",
    date: "January 2025",
    description: "Cleared the SQL Skill Assessment with a 3-Star Bronze Badge in MySQL.",
    image: "/certificates/hackerrank-sql.jpg",
    url: "https://www.hackerrank.com/certificates/5a05c7269567",
  },
  {
    title: "C++ — 3-Star Bronze Badge",
    issuer: "HackerRank",
    date: "2024",
    description: "Achieved a 3-Star Bronze Badge in C++ for consistent coding performance.",
    url: "https://www.hackerrank.com/profile/thavamurugan7177",
  },
  {
    title: "Computer Hardware & Networking",
    issuer: "Bharathidasan University (IECD) — SULTS",
    date: "September 2023",
    description: "Certificate Programme in Computer Hardware & Networking — First Class (195/300).",
    image: "/certificates/hardware-networking.jpg",
  },
  {
    title: "Workshop on Internet of Things",
    issuer: "Roborian, Maruthupandiyar College",
    date: "February 2023",
    description: "Certificate of Participation for a two-day hands-on workshop on the Internet of Things.",
    image: "/certificates/iot-workshop.jpg",
  },
  {
    title: "Diploma in Desktop Publishing",
    issuer: "CCS Computer Education",
    date: "2015 – 2016",
    description: "CorelDRAW, PageMaker & Photoshop — passed with 98%, First Class.",
    image: "/certificates/desktop-publishing.jpg",
  },
  {
    title: "Programming in C",
    issuer: "Bharathidasan University (IECD) — SULTS",
    date: "February – March 2016",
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
];

export const nav = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Credentials", href: "/#certifications", id: "certifications" },
  { label: "Blog", href: "/blog", id: "blog" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

// The live site address. Netlify sets URL during every build (your custom domain once
// one is connected, otherwise the *.netlify.app address). Set SITE_URL to override.
// Only read on the server: metadata, sitemap, robots.txt and JSON-LD.
export const siteUrl = (process.env.SITE_URL || process.env.URL || "http://localhost:3000").replace(
  /\/+$/,
  ""
);
