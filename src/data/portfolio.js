export const site = {
  name: "Tanya",
  fullName: "Tanya Aggarwal",
  title: "CS undergrad building systems that solve real problems",
  tagline:
    "Algorithms, full-stack development, and applied AI — from Chrome extensions to railway simulators to placement SaaS",
  badge: "Open to SDE/SWE opportunities · 2026–27",
  email: "tanyaaggarwal523@gmail.com",
  location: "Noida, Uttar Pradesh",
  resumeUrl: "/resume.pdf",
  links: {
    github: "#",
    linkedin: "https://www.linkedin.com/in/tanya-aggarwal-198039316",
    whatsapp: "#",
  },
};

export const about = {
  bio: "2nd-year CSE undergrad at JIIT Noida (CGPA 8.8, Top 10% of batch). I build systems that solve real problems — not tutorial clones. Currently tech lead at Writomat, working at the intersection of algorithms, full-stack development, and applied AI.",
  highlights: [
    "Tech lead at Writomat — React Native, Expo & Firebase couples app (4-person team)",
    "DarkShield: 93.2% F1 Chrome extension detecting e-commerce dark patterns with ONNX inference",
    "RailGuard: C++17 graph simulator modeling Indian Railways cascading delays & vulnerabilities",
  ],
  stats: [
    { value: "8.8", label: "CGPA · Top 10% Batch" },
    { value: "3", label: "Production Projects" },
    { value: "93.2%", label: "DarkShield F1 Score" },
  ],
};

export const experience = [
  {
    company: "Writomat",
    role: "Application Developer · Tech Lead",
    period: "June 2026 – Present",
    location: "Gurugram",
    description:
      "Tech lead on a 4-person team building a couples relationship app (React Native, Expo, Firebase). Architected Firebase data structures, Figma-to-code pipeline, and core app navigation. One of two technical leads driving iOS development end-to-end.",
  },
];

export const education = {
  school: "Jaypee Institute of Information Technology, Noida",
  degree: "B.Tech — Computer Science",
  graduationYear: "2028",
  started: "July 2024",
  focus: ["Algorithms", "Full-Stack (MERN)", "AI/ML", "Data Structures"],
};

export const services = [
  {
    icon: "🌐",
    title: "Website Development",
    description:
      "Clean, mobile-friendly websites built fast using modern tools",
  },
  {
    icon: "📱",
    title: "Landing Pages",
    description:
      "High-converting single pages for your product or service",
  },
  {
    icon: "📊",
    title: "AI & Data Projects",
    description: "Dashboards, data analysis, and AI-powered tools",
  },
  {
    icon: "🎨",
    title: "Brand & Social Setup",
    description: "Logo, color palette, and social media profile setup",
  },
];

export const projects = [
  {
    name: "DarkShield",
    description:
      "Chrome extension detecting dark patterns in real time across Indian e-commerce. Custom 5,664-sample dataset, 93.2% F1 with ONNX in-browser inference. Analyzed 400+ pages across Flipkart, Amazon & MakeMyTrip.",
    tags: ["Python", "Flask", "ONNX", "Random Forest", "Chrome Extension"],
    liveUrl: null,
    githubUrl: "#",
    liveLabel: null,
  },
  {
    name: "RailGuard",
    description:
      "C++17 graph simulator of the Indian Railways network. Tarjan's bridge-finding, Kahn's topological sort & Sprague-Grundy game theory to model cascading delays. 16.1% PDM reduction with 3 targeted interventions.",
    tags: ["C++17", "Graph Theory", "Algorithms", "Tarjan's Algorithm"],
    liveUrl: null,
    githubUrl: "#",
    liveLabel: null,
  },
  {
    name: "PlacementOS",
    description:
      "Full-stack SaaS for placement season serving JIIT students. AI mock interviews, ATS resume scoring, peer benchmarking & skill gap analysis in one deployed platform.",
    tags: ["React", "Vite", "Node.js", "FastAPI", "MongoDB Atlas", "OpenAI"],
    liveUrl: "#",
    githubUrl: "#",
    liveLabel: "Live Demo",
  },
  {
    name: "Gulmohar Café",
    description:
      "Conversion-focused landing page for a local artisan café — menu highlights, story-driven branding, and mobile-first design built to drive foot traffic.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "/gulmohar-cafe",
    githubUrl: null,
    liveLabel: "View Website",
  },
  {
    name: "Elite Academy",
    description:
      "Full coaching institute website — JEE/NEET programs, hall of fame, faculty showcase, FAQ, lead capture form, and WhatsApp enquiry for admissions.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "/elite-academy",
    githubUrl: null,
    liveLabel: "View Website",
  },
];

export const skillGroups = [
  {
    label: "Frontend & Mobile",
    skills: ["React", "React Native", "Expo", "Tailwind CSS", "Figma"],
  },
  {
    label: "Backend",
    skills: ["Node.js", "FastAPI", "Firebase", "MongoDB", "REST APIs"],
  },
  {
    label: "Data / AI",
    skills: ["Machine Learning", "ONNX", "Algorithms", "C++", "Python"],
  },
  {
    label: "Tools",
    skills: ["Git", "Data Structures"],
  },
];

// Replace with real testimonials later
export const testimonials = [
  {
    quote:
      "Tanya built our website in just 3 days. Super professional and easy to work with!",
    name: "Riya S.",
    role: "Fitness Coach",
  },
  {
    quote:
      "She understood exactly what we needed and delivered beyond expectations.",
    name: "Arjun M.",
    role: "Photographer",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
