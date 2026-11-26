// ============================================================================
// PROJECTS CONFIGURATION
// Update project GitHub repository URLs, Live Demo URLs, and images here.
// ============================================================================

export type ProjectVisualType =
  | "face-recognition"
  | "schemes-finder"
  | "blockchain-voting";

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  technicalImplementation: string[];
  technologies: string[];
  features: string[];
  /**
   * TODO: Replace "#" with your actual GitHub repository URL when ready.
   * Example: "https://github.com/shiv2118raj/doorstep-face-verification"
   */
  githubUrl: string;
  /**
   * TODO: Replace "#" with your deployed Vercel / live demo URL when ready.
   * Example: "https://doorstep-face-verification.vercel.app"
   */
  liveUrl: string;
  /**
   * TODO: Replace with a real project screenshot in public/images/projects/
   * Example: "/images/projects/face-verification.png"
   */
  image: string;
  featured: boolean;
  visualType: ProjectVisualType;
}

export const projectsData: ProjectItem[] = [
  {
    id: "door-step-face-verification",
    number: "01",
    title: "DOOR STEP VERIFICATION USING FACE RECOGNITION",
    category: "Computer Vision & Access Control",
    description:
      "Developed a face recognition-based access control system using Next.js, TypeScript, and TensorFlow.js to perform real-time facial verification through webcam integration.",
    problem:
      "Traditional keycard and PIN-based door access systems are vulnerable to credential sharing, unauthorized duplication, and lack real-time biometric auditability.",
    solution:
      "Built an end-to-end web-integrated biometric access control platform that captures live webcam frames, computes facial embeddings in the browser with TensorFlow.js, verifies confidence scores against stored records, and triggers automated door lock actuation via secure APIs.",
    technicalImplementation: [
      "Client-side real-time webcam stream processing and facial verification inference powered by TensorFlow.js inside a Next.js + TypeScript application.",
      "Supabase authentication paired with PostgreSQL and Row-Level Security (RLS) policies to isolate user roles, facial templates, and access logs.",
      "Thresholded verification confidence scoring connected to API-based hardware endpoints for automated door lock control and immutable audit logging.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "TensorFlow.js",
      "Supabase",
      "PostgreSQL",
    ],
    features: [
      "Real-time facial verification",
      "Webcam integration",
      "Supabase authentication",
      "PostgreSQL database",
      "Row-Level Security",
      "User role management",
      "Facial data management",
      "Secure access records",
      "API-based hardware integration",
      "Automated door lock control",
      "Verification confidence scores",
      "Audit logging",
    ],
    githubUrl: "https://github.com/shiv2118raj/DOOR-STEP-VERICATION-USING-FACE-RECOGNITION",
    // TODO: Insert real Live Demo URL for Project 1
    liveUrl: "#",
    image: "/images/projects/face-verification.svg",
    featured: true,
    visualType: "face-recognition",
  },
  {
    id: "government-schemes-finder",
    number: "02",
    title: "GOVERNMENT SCHEMES FINDER",
    category: "Full-Stack & Conversational AI",
    description:
      "Developed a multilingual government scheme discovery platform supporting nine Indian languages.",
    problem:
      "Citizens often struggle to discover and verify eligibility for public welfare schemes due to fragmented portals, complex policy language, and language barriers.",
    solution:
      "Engineered a unified discovery platform supporting nine Indian languages, pairing an intelligent RASA conversational assistant and eligibility matching engine with OCR document verification and end-to-end application tracking.",
    technicalImplementation: [
      "React.js frontend localized for nine Indian languages integrated with a Node.js and Express.js REST API layer protected by JWT authentication.",
      "Conversational AI pipeline built with RASA for guided natural-language discovery and personalized scheme recommendations based on citizen eligibility attributes.",
      "MongoDB document persistence combined with OCR-based document verification and real-time application status tracking.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "RASA",
    ],
    features: [
      "Multilingual support",
      "AI-powered RASA chatbot",
      "Eligibility-based recommendation system",
      "REST APIs",
      "JWT authentication",
      "OCR-based document verification",
      "Application tracking",
      "Personalized assistance",
    ],
    githubUrl: "https://github.com/shiv2118raj/GOVERMENT-SCHEME-FINDER",
    // TODO: Insert real Live Demo URL for Project 2
    liveUrl: "#",
    image: "/images/projects/schemes-finder.svg",
    featured: true,
    visualType: "schemes-finder",
  },
  {
    id: "blockchain-ai-voting-system",
    number: "03",
    title: "BLOCKCHAIN BASED AI VOTING SYSTEM",
    category: "Biometric Auth & Cryptographic Ledger",
    description:
      "Developed a blockchain-based electronic voting platform using Next.js, TypeScript, and Supabase, integrating face recognition through face-api.js for biometric voter authentication.",
    problem:
      "Digital voting systems must prevent impersonation and double voting while preserving verifiable, tamper-evident ballot integrity and transparent auditability.",
    solution:
      "Designed a secure electronic voting platform combining webcam-based biometric registration and real-time face-api.js verification with cryptographic hash-chained vote recording and role-based election governance.",
    technicalImplementation: [
      "Biometric registration and live voter verification workflow powered by face-api.js within a strict TypeScript + Next.js App Router architecture.",
      "Tamper-evident blockchain-style vote recording using cryptographic hashing chained across records for verifiable election integrity.",
      "PostgreSQL persistence via Supabase with Row-Level Security (RLS) policies separating voter verification, election administration, and transparent result tracking.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "face-api.js",
      "PostgreSQL",
      "Blockchain",
      "Cryptographic Hashing",
    ],
    features: [
      "Webcam-based voter registration",
      "Real-time facial verification",
      "Biometric voter authentication",
      "Role-based election management",
      "Blockchain-based vote recording",
      "Cryptographic hashing",
      "PostgreSQL",
      "Supabase Row-Level Security",
      "Tamper-evident voting records",
      "Transparent result tracking",
    ],
    githubUrl: "https://github.com/shiv2118raj/BLOCKCHAIN-BASED-AI-VOTING-SYSTEM",
    // TODO: Insert real Live Demo URL for Project 3
    liveUrl: "#",
    image: "/images/projects/blockchain-voting.svg",
    featured: true,
    visualType: "blockchain-voting",
  },
];
