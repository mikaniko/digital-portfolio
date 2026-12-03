import {
  Network,
  ShieldCheck,
  Code2,
  Wrench,
  Users,
  GraduationCap,
  Target,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  name: "Mary Bernadine Portem",
  role: "IT Student · Aspiring Network Administrator",
  degree: "Bachelor Of Science in Information Technology",
  school: "STI COLLEGE LEGAZPI",
  intro:
    "I am a Frontend and Junior Web Developer—and an Information Technology student at STI College Legazpi—with hands-on experience building responsive user interfaces and collaborative web applications. My core frontend stack includes HTML, CSS, JavaScript, TypeScript, React, Next.js, and Tailwind CSS, along with UI testing, bug debugging, and Git workflows. Alongside frontend development, I bring a practical foundation in IT troubleshooting, networking fundamentals, and system administration, helping me understand how web interfaces connect with real-world systems as I grow my career.",
  email: "nadineporte@gmail.com",
  phone: "+63 950 355 4087",
  linkedin: "https://linkedin.com/in/mary-bernadine-portem-b5a508406",
  github: "https://github.com/mikaniko",
};

export const navLinks = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Certifications",
  "Contact",
] as const;

export type Card = { icon: LucideIcon; title: string; text: string };
export const about: Card[] = [
  {
    icon: GraduationCap,
    title: "Academic Background",
    text: "BS in Information Technology student at STI College Legazpi, building hands-on skills across web interfaces, databases, and networking.",
  },
  {
    icon: Sparkles,
    title: "What I Build & Explore",
    text: "Responsive UIs with React, Next.js, TypeScript, and Tailwind CSS, alongside router setups, diagnostics, and UI testing.",
  },
  {
    icon: Target,
    title: "Career Direction",
    text: "Growing as a Frontend & Junior Web Developer while building strong foundations in network administration and IT support.",
  },
  
  
];

export type TechItem = {
  name: string;
  category: "Frontend" | "Backend & Runtime" | "Database" | "Programming";
};

export const techStack: TechItem[] = [
  { name: "HTML5", category: "Frontend" },
  { name: "CSS3", category: "Frontend" },
  { name: "JavaScript (ES6)", category: "Frontend" },
  { name: "React.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Node.js", category: "Backend & Runtime" },
  { name: "SQL", category: "Database" },
  { name: "MySQL", category: "Database" },
  { name: "C#", category: "Programming" },
  { name: "Java", category: "Programming" },
];

export type SkillGroup = {
  icon: LucideIcon;
  title: string;
  group: "Technical" | "Soft";
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    icon: Network,
    title: "Networking Fundamentals",
    group: "Technical",
    items: [
      "OSI & TCP/IP Models",
      "IP Addressing",
      "DNS & DHCP",
      "LAN / WAN Concepts",
      "Troubleshooting (ping, ipconfig)",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity Fundamentals",
    group: "Technical",
    items: [
      "Threat Awareness (Phishing, Malware, Password Attacks)",
      "Secure Password Practices",
      "Basic Cybersecurity Awareness",
    ],
  },
  {
    icon: Code2,
    title: "Programming & Web Development",
    group: "Technical",
    items: [
      "C#",
      "JavaScript (ES6)",
      "HTML5",
      "CSS3",
      "React.js",
      "Tailwind CSS",
    ],
  },
  {
    icon: Wrench,
    title: "Tools & Platforms",
    group: "Technical",
    items: ["Visual Studio Code", "Git & GitHub Fundamentals"],
  },
  {
    icon: Users,
    title: "Soft Skills",
    group: "Soft",
    items: [
      "Problem-Solving & Analytical Thinking",
      "Communication & Interpersonal Skills",
      "Team Collaboration",
      "Time Management",
      "Adaptability & Willingness to Learn",
      "Patience & Responsibility",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  skills: string[];
  tags: string[];
  github: string;
  demo: string;
};

export const projects: Project[] = [
  {
  
    title: "Young Farmers Challenge Program Management System",
    description:
      "Web application for DA-AMAD Bicol Region managing Young Farmers Challenge workflows across Start-Up, Upscale, and Intercollegiate tracks, from pre-registration and evaluation to pitching scores and compliance reports.",
    skills: ["Role-based access", "Workflow automation", "QA & usability testing"],
    tags: ["React.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
    github: "",
    demo: "",
  },
    {
    title: "Simple Calculator Web App",
    description:
      "A fully functional web-based calculator that handles core arithmetic operations through JavaScript logic. Designed a clean, responsive interface that adapts across screen sizes, showing my understanding of front-end layout principles.",
    skills: ["Event handling", "Responsive layout"],
    tags: ["JavaScript (ES6)", "HTML5", "CSS3"],
    github: "",
    demo: "#",
  },
  {
    title: "Library Management System",
    description:
      "A desktop application that manages library records, book borrowing, and returns, replacing manual tracking with a single organized system. Designed and built the application independently, from planning the features to implementing the full workflow.",
    skills: ["OOP design", "Workflow planning", "Input validation"],
    tags: ["C#", "Desktop App"],
    github: "",
    demo: "#",
  },
  {
    title: "POS Ordering System",
    description:
      "System enabling customers to place orders while helping staff manage products, orders, payments, and sales records.",
    skills: ["Order flow", "Inventory & sales tracking", "Reporting"],
    tags: ["POS", "System Design"],
    github: "",
    demo: "#",
  },
];

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  file: string;
};

export const certifications: Certificate[] = [
  {
    id: "intro-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    file: "/Introduction_to_Cybersecurity_certificate_nadineportem-gmail-com_d330b96b-cfd0-48ac-8376-52377479fc1f.pdf",
  },
  {
    id: "data-analytics",
    title: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy | DICT-ITU DTC",
    file: "/Data_Analytics_Essentials_certificate_nadineportem-gmail-com_ee12f822-ece9-4075-ac0f-8811faea19f1.pdf",
  },
  {
    id: "day-1-cert",
    title: "SPARK YOUR VA JOURNEY: Organize Like a Pro! Getting Started as an Administrative VA",
    issuer: "AI4AI",
    file: "/PORTEM_MARY BERNADINE_DAY 1.pdf",
  },
  {
    id: "general-cert",
    title: "Java Fundamentals",
    issuer: "Oracle Academy",
    file: "/certificate.pdf",
  },
];