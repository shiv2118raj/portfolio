// ============================================================================
// EDUCATION & CERTIFICATIONS CONFIGURATION
// ============================================================================

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  current?: boolean;
  coursework?: string[];
}

export const educationData: EducationEntry[] = [
  {
    id: "svce-bengaluru",
    institution: "Sri Venkateshwara College of Engineering",
    degree: "BE in Information Science",
    period: "October 2023 – 2027",
    scoreLabel: "CGPA",
    scoreValue: "6.4",
    current: true,
    coursework: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Computer Networks",
      "Database Management Systems",
      "Computational Theory",
      "Software Development",
      "Operating Systems",
    ],
  },
  {
    id: "abr-college-sasaram",
    institution: "Awadhoot Bhagwan Ram College, SASARAM",
    degree: "Intermediate Education",
    period: "May 2022",
    scoreLabel: "Percentage",
    scoreValue: "64%",
  },
  {
    id: "abr-foundation-sasaram",
    institution: "ABR Foundation School, SASARAM",
    degree: "Secondary Education",
    period: "May 2020",
    scoreLabel: "Percentage",
    scoreValue: "61%",
  },
];

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  category: string;
  credentialCode: string;
}

export const certificationsData: CertificationEntry[] = [
  {
    id: "html5-infosys",
    title: "HTML5",
    issuer: "Infosys Springboard",
    category: "Web Foundations",
    credentialCode: "WEB-01",
  },
  {
    id: "css3-infosys",
    title: "CSS3",
    issuer: "Infosys Springboard",
    category: "Responsive Styling",
    credentialCode: "WEB-02",
  },
  {
    id: "javascript-infosys",
    title: "JavaScript",
    issuer: "Infosys Springboard",
    category: "Client-Side Logic",
    credentialCode: "WEB-03",
  },
  {
    id: "networking-web-tech-infosys",
    title: "Networking and Web Technology",
    issuer: "Infosys Springboard",
    category: "Systems & Protocols",
    credentialCode: "NET-04",
  },
];
