export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  employmentType: string;
  period: string;
  location: string;
  summary: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  issued?: string;
  credentialUrl: string;
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "vixva-technology",
    role: "Software Developer & Software QA Engineer",
    company: "Vixva Technology Enterprises Pvt Ltd",
    employmentType: "Internship · Remote",
    period: "Oct 2026 – Present",
    location: "Colombo District, Sri Lanka",
    summary:
      "Contributing across software development and software quality assurance workflows in a remote engineering environment.",
  },
  {
    id: "sky-smart-technology",
    role: "Software Quality Assurance Engineer",
    company: "Sky Smart Technology (Pvt) Ltd",
    employmentType: "Internship · On-site",
    period: "Jul 2026 – Oct 2026",
    location: "Sri Lanka",
    summary:
      "Completed a 4-month on-site Quality Assurance internship focused on manual testing, API testing, and structured defect verification.",
  },
  {
    id: "freelance-manual-qa",
    role: "Freelance Manual QA Tester",
    company: "Independent QA Practice",
    employmentType: "Freelance",
    period: "Present",
    location: "Remote",
    summary:
      "Providing manual website testing, functional verification, UI/usability reviews, test case design, Postman REST API checks, and developer-ready bug reports.",
  },
];

export const educationEntries: EducationEntry[] = [
  {
    id: "bsc-cardiff-icbt",
    degree: "B.Sc. in Computer Software Engineering",
    institution: "Cardiff Metropolitan University · ICBT Campus",
    period: "2022 – Jan 2026",
  },
  {
    id: "hd-cardiff",
    degree: "Higher Diploma in Computing & Software Engineering",
    institution: "Cardiff Metropolitan University",
    period: "2022 – 2024",
  },
];

export const certificationEntries: CertificationEntry[] = [
  {
    id: "leeds-software-testing",
    title: "Foundations of Software Testing and Validation",
    issuer: "University of Leeds",
    issued: "Apr 2026",
    credentialUrl:
      "https://coursera.org/share/4fd45ce45ca476e1f7b9c0be25034d45",
  },
  {
    id: "board-infinity-testing-tools",
    title: "Automation and Modern Testing Tools",
    issuer: "Board Infinity",
    credentialUrl:
      "https://coursera.org/share/47e7e2b3648170bb26f4811144007a9d",
  },
  {
    id: "simplilearn-genai-testing",
    title: "Generative AI Course in Software Testing and Documentation",
    issuer: "Simplilearn",
    issued: "Apr 2026",
    credentialUrl:
      "https://coursera.org/share/26f6c8444b192a31de10ad773d159245",
  },
  {
    id: "nvidia-networking",
    title: "Introduction to Networking",
    issuer: "NVIDIA",
    issued: "Apr 2026",
    credentialUrl:
      "https://coursera.org/share/944431473de424178a66dcf7407aa4cc",
  },
  {
    id: "google-ai-app-building",
    title: "AI For App Building",
    issuer: "Google",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/7N167WOZIA9R",
  },
  {
    id: "google-ai-data-analysis",
    title: "AI For Data Analysis",
    issuer: "Google",
    issued: "Mar 2026",
    credentialUrl:
      "https://coursera.org/share/c1da4b9245ac30e6619a2197a4b0eaf2",
  },
  {
    id: "google-ai-fundamental",
    title: "AI Fundamental",
    issuer: "Google",
    issued: "Mar 2026",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/certificate/LZT6X9AGWPYN",
  },
  {
    id: "edureka-n8n-ai-agent",
    title: "Build AI Agent With n8n",
    issuer: "Edureka",
    issued: "Jun 2026",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/C7VCO6DL8IG5",
  },
];
