export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  github: string;
  linkedin: string;
  availability: string;
  headline: string;
  heroDescription: string;
  resumePath: string;
  heroPhoto: string;
  aboutPhoto: string;
}

export interface ProfileCard {
  label: string;
  value: string;
}

export interface AboutContent {
  bio: string;
  profileCards: ProfileCard[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string | null;
  grade: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  features: string[];
  tech: string[];
  github: string | null;
  live: string | null;
}

export interface ExperienceItem {
  role: string;
  company: string;
  modality: string;
  period: string | null;
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  id: number;
  name: string;
  issuer: string;
  verifyUrl: string | null;
}

export const personalInfo: PersonalInfo = {
  name: "Vikas S Mirji",
  title: "Computer Science Engineer | Python Developer | AI/ML Enthusiast",
  email: "vikassm0007@gmail.com",
  github: "https://github.com/vikassm0007-arch",
  linkedin: "https://www.linkedin.com/in/vikas-s-mirji-5469013a1/",
  availability: "Open to Software Development Opportunities",
  headline: "Building Intelligent Solutions. Creating Digital Possibilities.",
  heroDescription:
    "Passionate about software engineering, artificial intelligence and building technology that solves real-world problems.",
  resumePath: "/Vikas-S-Mirji-Resume.pdf",
  heroPhoto: "/images/hero-green.jpg",
  aboutPhoto: "/images/about-suit.jpg",
};

export const aboutContent: AboutContent = {
  bio: "I am Vikas S Mirji, a Computer Science and Engineering student at Visvesvaraya Technological University. My primary interests include Python development, Artificial Intelligence, Machine Learning, Data Structures and Full-Stack Development. I enjoy developing practical applications that improve accessibility, simplify workflows and solve real-world problems. Through internships and independent projects, I have gained experience in programming, application development, AI-powered solutions and problem-solving. My ambition is to grow into a skilled software engineer and contribute to innovative technology projects.",
  profileCards: [
    { label: "Degree", value: "B.E. Computer Science & Engineering" },
    { label: "University", value: "Visvesvaraya Technological University" },
    { label: "CGPA", value: "7.5" },
    { label: "Period", value: "2023–Present" },
    { label: "Focus", value: "AI, Python & Software Development" },
  ],
};

export const educationList: EducationItem[] = [
  {
    degree: "B.E. CSE",
    institution: "Visvesvaraya Technological University",
    period: "2023–Present",
    grade: "CGPA 7.5",
  },
  {
    degree: "Science (PCMB)",
    institution: "Smt. Vidya P. Hanchinmani PU Science College, Dharwad",
    period: null,
    grade: "70%",
  },
  {
    degree: "Secondary Education",
    institution: "Jawahar Navodaya Vidyalaya",
    period: "2016–2022",
    grade: "79%",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming",
    skills: ["Python", "Java", "SQL"],
  },
  {
    category: "Core CS",
    skills: ["Data Structures & Algorithms", "OOP", "Problem Solving"],
  },
  {
    category: "AI & ML",
    skills: ["Machine Learning (Basics)", "Generative AI", "OCR"],
  },
  {
    category: "Development",
    skills: ["Full-Stack", "Backend", "Frontend"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub"],
  },
];

export const projectsList: Project[] = [
  {
    id: "accessai",
    name: "AccessAI – Adaptive AI Interface",
    description:
      "AI-powered adaptive accessibility platform helping users discover scholarships and complete application forms.",
    features: [
      "OCR extraction",
      "Automatic form filling",
      "Multilingual assistance",
      "Voice support",
      "Adaptive interface",
    ],
    tech: ["Python", "AI", "OCR"],
    github: null, // No GitHub link provided yet
    live: null,
  },
  {
    id: "digital-subsidy-platform",
    name: "Digital Subsidy & Grant Platform (Infosys Springboard internship project)",
    description:
      "Simplifies government scheme discovery, subsidy/grant applications, verification and administration.",
    features: [
      "Scheme discovery",
      "Subsidy/grant applications",
      "Verification workflows",
      "Administration modules",
    ],
    tech: ["Full-Stack", "SQL"],
    github: null, // No GitHub link provided yet
    live: null,
  },
  {
    id: "scheme-check-app",
    name: "Scheme Check App",
    description:
      "AI-based assistant that identifies government schemes a user may be eligible for.",
    features: [
      "Eligibility identification",
      "Government scheme indexing",
      "Interactive citizen recommendations",
    ],
    tech: ["Python", "AI", "Full-Stack"],
    github: null, // No GitHub link provided yet
    live: null,
  },
  {
    id: "intervue-ai",
    name: "InterVue.AI – AI Interview Assistant",
    description: "Interview preparation platform.",
    features: [
      "Resume analysis",
      "Technical + HR prep",
      "Interview simulation",
      "AI feedback",
      "Performance tracking",
      "STAR-method analytics",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/vikassm0007-arch/AI-Interview-Assistant",
    live: "https://ai-interview-assistant-green-eight.vercel.app/",
  },
];

export const experienceList: ExperienceItem[] = [
  {
    role: "Python Developer Intern",
    company: "Infosys Springboard",
    modality: "Virtual Internship",
    period: "Aug 2026 – Oct 2026",
    summary:
      "Developed Digital Subsidy & Grant Administration Platform; built scheme discovery modules; online application submission; verification and administration workflows; completed Internship 7.0 (B3); Certificate of Completion.",
    highlights: [
      "Developed Digital Subsidy & Grant Administration Platform",
      "Built scheme discovery modules",
      "Engineered online application submission workflow",
      "Implemented verification and administration workflows",
      "Completed Internship 7.0 (B3)",
      "Received Certificate of Completion",
    ],
  },
  {
    role: "Java Developer Intern",
    company: "Cognifyz Technologies",
    modality: "Virtual Internship",
    period: null,
    summary:
      "Core Java, OOP, data structures and control flow, structured Java solutions, debugging and testing.",
    highlights: [
      "Core Java development and OOP principles",
      "Data structures and algorithmic control flow",
      "Engineered structured Java application solutions",
      "Unit testing, debugging, and quality assurance",
    ],
  },
  {
    role: "Software Development Intern",
    company: "Prodigy InfoTech",
    modality: "Virtual Internship",
    period: null,
    summary:
      "Worked on software development tasks and built hands-on projects as part of the internship program, strengthening core programming, problem-solving, and structured application development skills.",
    highlights: [
      "Completed practical software development tasks across the internship program",
      "Built hands-on projects focused on clean, structured code",
      "Applied core programming fundamentals and problem-solving techniques",
      "Practiced iterative testing, debugging, and solution refinement",
    ],
  },
];

export const certificationsList: CertificationItem[] = [
  {
    id: 1,
    name: "Infosys Springboard 7.0 – Artificial Intelligence",
    issuer: "Infosys Springboard",
    verifyUrl: null,
  },
  {
    id: 2,
    name: "AI Primer Certification – Infosys Springboard",
    issuer: "Infosys Springboard",
    verifyUrl: null,
  },
  {
    id: 3,
    name: "BE10X – AI Tools & Claude Workshop",
    issuer: "BE10X",
    verifyUrl: null,
  },
  {
    id: 4,
    name: "Introduction to Generative AI – Google Cloud",
    issuer: "Google Cloud",
    verifyUrl: null,
  },
  {
    id: 5,
    name: "Introduction to Data Science – Cisco Networking Academy",
    issuer: "Cisco Networking Academy",
    verifyUrl: null,
  },
  {
    id: 6,
    name: "Python Essentials 1 & 2 – Cisco Networking Academy",
    issuer: "Cisco Networking Academy",
    verifyUrl: null,
  },
  {
    id: 7,
    name: "Software Development – Prodigy InfoTech",
    issuer: "Prodigy InfoTech",
    verifyUrl: null,
  },
  {
    id: 8,
    name: "Frontend Development using AI 2026 – YS Innovation Hub",
    issuer: "YS Innovation Hub",
    verifyUrl: null,
  },
];
