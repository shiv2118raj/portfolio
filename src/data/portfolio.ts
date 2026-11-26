// ============================================================================
// CENTRAL PORTFOLIO CONFIGURATION
// Update personal information, social URLs, bio, and contact details here.
// All components import directly from this single source of truth.
// ============================================================================

export const portfolio = {
  name: "Shiv Raj",
  location: "Bengaluru, Karnataka, India",
  phone: "6203819548",
  email: "shivrajssm62038@gmail.com",
  company: {
    name: "werbAi.com",
    role: "Co-founder & CEO",
    url: "https://www.werbai.com/",
  },
  social: {
    github: "https://github.com/shiv2118raj",
    linkedin: "https://www.linkedin.com/in/shiv-raj-434b96321",
  },
} as const;

export const contactLinks = {
  emailHref: `mailto:${portfolio.email}`,
  phoneHref: `tel:+91${portfolio.phone}`,
  githubHref: portfolio.social.github,
  linkedinHref: portfolio.social.linkedin,
  companyHref: portfolio.company.url,
} as const;

export const heroData = {
  badge: "Available for Software & AI Engineering Opportunities",
  title: "SHIV RAJ",
  rolesLine:
    "Co-founder & CEO of werbAi.com  •  Information Science Engineer  •  Full-Stack & AI Developer",
  typingRoles: [
    "Co-founder & CEO at werbAi.com",
    "Full-Stack Developer",
    "AI Enthusiast",
    "Problem Solver",
  ],
  headline: "Building Intelligent Digital Experiences with Code, AI & Creativity.",
  supportingText:
    "Co-founder and CEO of werbAi.com and Information Science engineering student passionate about software development, AI-powered applications, full-stack development, problem solving and building technology that solves real-world problems.",
  ctaPrimary: "View My Work",
  ctaSecondary: "Contact Me",
} as const;

export const aboutData = {
  eyebrow: "About Me",
  heading: "Engineering software where clean architecture meets applied intelligence.",
  paragraphs: [
    "I am the Co-founder and CEO of werbAi.com and an Information Science engineering student with strong foundations in programming, data structures, algorithms, problem solving, full-stack development, and AI-powered applications.",
    "I enjoy building practical technology solutions, leading AI-driven products, and exploring modern technologies.",
  ],
  focusAreas: [
    "Software Development",
    "Full-Stack Development",
    "Artificial Intelligence",
    "Data Structures & Algorithms",
    "Competitive Programming",
    "Cloud Technologies",
    "Innovative Technology Projects",
  ],
} as const;

export interface InterestItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  iconName: "trophy" | "circle-dot" | "pen-tool" | "pencil" | "compass" | "sparkles";
}

export const interestsData: InterestItem[] = [
  {
    id: "cricket",
    name: "Cricket",
    tagline: "Strategy, teamwork, and high-pressure decision making on the pitch.",
    category: "Athletics",
    iconName: "trophy",
  },
  {
    id: "football",
    name: "Football",
    tagline: "Fast transitions, spatial awareness, and relentless momentum.",
    category: "Athletics",
    iconName: "circle-dot",
  },
  {
    id: "drawing",
    name: "Drawing",
    tagline: "Translating visual proportion and structure onto paper.",
    category: "Visual Arts",
    iconName: "pen-tool",
  },
  {
    id: "sketching",
    name: "Sketching",
    tagline: "Rapid ideation, shading studies, and creative observation.",
    category: "Visual Arts",
    iconName: "pencil",
  },
  {
    id: "traveling",
    name: "Traveling",
    tagline: "Discovering diverse cultures, perspectives, and landscapes.",
    category: "Exploration",
    iconName: "compass",
  },
  {
    id: "exploring",
    name: "Exploring New Things",
    tagline: "Diving into emerging tools, systems, and unconventional ideas.",
    category: "Curiosity",
    iconName: "sparkles",
  },
];

export const contactSectionData = {
  eyebrow: "Get In Touch",
  headline: "Let's Build Something Great.",
  supportingText:
    "Have an idea, project, opportunity, or simply want to connect? Let's talk.",
} as const;

export const footerData = {
  quote: "Building with code, creativity and curiosity.",
  copyrightYear: 2026,
} as const;

export const navItems = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "education", label: "Education", href: "#education" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const seoData = {
  title: "Shiv Raj | Co-founder & CEO of werbAi.com | Full-Stack & AI Developer",
  description:
    "Portfolio of Shiv Raj, Co-founder & CEO of werbAi.com and Information Science engineering student building full-stack, AI-powered and intelligent software applications.",
  // TODO: Update NEXT_PUBLIC_SITE_URL in .env.local or Vercel project settings after deployment
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://shivraj-portfolio.vercel.app",
  keywords: [
    "Shiv Raj",
    "werbAi.com",
    "Co-founder and CEO",
    "Information Science Engineer",
    "Full-Stack Developer",
    "AI Developer",
    "Software Engineer Portfolio",
    "Next.js Developer",
    "Bengaluru",
  ],
} as const;
