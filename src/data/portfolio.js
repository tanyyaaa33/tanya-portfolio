export const site = {
  name: "Tanya",
  fullName: "Tanya Aggarwal",
  title: "CS undergrad building systems that solve real problems",
  tagline:
    "Algorithms, full-stack development, and applied ML — Chrome extensions and railway simulation.",
  badge: "Open to SWE internships · May–Jun 2027",
  email: "tanyaaggarwal523@gmail.com",
  location: "Noida, Uttar Pradesh",
  resumeUrl: "/resume.pdf",
  links: {
    github: "https://github.com/tanyyaaa33",
    linkedin: "https://www.linkedin.com/in/tanya-aggarwal-198039316",
  },
};

export const about = {
  bio: "3rd-year CSE at JIIT Noida (CGPA 8.64). Tech lead at Writomat, working across algorithms, full-stack development, and applied ML.",
  highlights: [
    "Tech lead at Writomat — React Native, Expo, and Firebase, on a 4-person team",
    "DarkShield: Chrome extension detecting e-commerce dark patterns, with in-browser ONNX inference (macro F1 0.905)",
    "RailGuard: C++17 graph simulator of cascading delays on a model of Indian Railways",
  ],
  stats: [
    { value: "8.64", label: "CGPA · JIIT Noida" },
    { value: "0.905", label: "DarkShield macro F1" },
    { value: "2028", label: "B.Tech graduation" },
  ],
};

export const experience = [
  {
    company: "Writomat",
    role: "Application Developer · Tech Lead",
    period: "July 2026 – Present",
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

export const services = [];

export const projects = [
  {
    name: "DarkShield",
    description:
      "Chrome extension that flags dark patterns on Indian e-commerce pages. In-browser ONNX inference. Merged holdout macro F1 0.905 on 5,663 labeled rows.",
    tags: ["Python", "Flask", "ONNX", "Random Forest", "Chrome Extension"],
    liveUrl: null,
    githubUrl: "https://github.com/tanyyaaa33/Darkshield",
    liveLabel: null,
  },
  {
    name: "RailGuard",
    description:
      "C++17 model of delay cascades on Indian Railways. Tarjan bridge and articulation-point search, a delay DAG, and interventions ranked by passenger-delay impact.",
    tags: ["C++17", "Graph Theory", "Algorithms", "Tarjan's Algorithm"],
    liveUrl: null,
    githubUrl: "https://github.com/tanyyaaa33/railguard",
    liveLabel: null,
  },
];

export const skillGroups = [
  {
    label: "Frontend & Mobile",
    skills: ["JavaScript", "React", "React Native", "Expo", "Tailwind CSS", "Figma"],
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

export const testimonials = [];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
