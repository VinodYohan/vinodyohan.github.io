export type ServiceIconName =
  | "globe"
  | "check-square"
  | "layout"
  | "compass"
  | "monitor-smartphone"
  | "clipboard-list"
  | "bug"
  | "webhook";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconName;
  deliverables: string[];
}

export const services: ServiceItem[] = [
  {
    id: "manual-website-testing",
    title: "Manual Website Testing",
    description:
      "Thorough, human-centered testing of your web application across real user journeys to uncover functional glitches, broken links, and unexpected edge cases.",
    icon: "globe",
    deliverables: [
      "End-to-end walkthrough report",
      "Prioritized issue list",
      "Annotated screenshots",
    ],
  },
  {
    id: "functional-testing",
    title: "Functional Testing",
    description:
      "Verification that every feature, form, authentication flow, and business rule behaves accurately against your specifications and user expectations.",
    icon: "check-square",
    deliverables: [
      "Requirement coverage checklist",
      "Pass / fail execution summary",
      "Defect reproduction reports",
    ],
  },
  {
    id: "ui-ux-testing",
    title: "UI / UX Testing",
    description:
      "Detailed visual and usability inspection focused on layout alignment, responsive behavior, readability, clear feedback states, and smooth user journeys.",
    icon: "layout",
    deliverables: [
      "UI inconsistency & spacing log",
      "Responsive viewport observations",
      "Actionable usability notes",
    ],
  },
  {
    id: "exploratory-testing",
    title: "Exploratory Testing",
    description:
      "Unscripted, investigative testing sessions designed to think like real users and surface subtle edge cases that rigid checklists often miss.",
    icon: "compass",
    deliverables: [
      "Session-based exploration notes",
      "Edge-case findings",
      "Risk areas to harden",
    ],
  },
  {
    id: "cross-browser-testing",
    title: "Cross-Browser Testing",
    description:
      "Validation of layout stability, interactive controls, and core flows across modern desktop and mobile browsers to prevent browser-specific regressions.",
    icon: "monitor-smartphone",
    deliverables: [
      "Browser & viewport test matrix",
      "Browser-specific bug reports",
      "Visual discrepancy evidence",
    ],
  },
  {
    id: "test-case-design",
    title: "Test Case Design & Execution",
    description:
      "Structured authoring and execution of clear, reusable test cases covering positive paths, negative inputs, and boundary conditions.",
    icon: "clipboard-list",
    deliverables: [
      "Excel / spreadsheet test suites",
      "Preconditions & expected results",
      "Execution status tracking",
    ],
  },
  {
    id: "bug-reporting",
    title: "Bug Reporting & Documentation",
    description:
      "Developer-friendly defect reports written with clear reproduction steps, environment details, expected vs. actual outcomes, and evidence so fixes happen faster.",
    icon: "bug",
    deliverables: [
      "Jira-ready bug tickets",
      "Step-by-step reproduction guides",
      "Console / network error captures",
    ],
  },
  {
    id: "rest-api-testing",
    title: "Basic REST API Testing using Postman",
    description:
      "Endpoint verification using Postman to validate HTTP status codes, JSON response structures, request parameters, and basic negative error responses.",
    icon: "webhook",
    deliverables: [
      "Postman request collection",
      "Request / response validation notes",
      "API defect documentation",
    ],
  },
];

export interface SkillCategory {
  title: string;
  subtitle: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Testing",
    subtitle: "Core quality assurance methodologies and test types",
    items: [
      "Manual Testing",
      "Functional Testing",
      "Exploratory Testing",
      "Regression Testing",
      "UI Testing",
      "API Testing",
    ],
  },
  {
    title: "Tools",
    subtitle: "Everyday QA, tracking, inspection, and test utilities",
    items: [
      "Jira",
      "Postman",
      "Chrome DevTools",
      "Microsoft Excel",
      "Playwright Fundamentals",
    ],
  },
  {
    title: "Technical",
    subtitle: "Web fundamentals that support root-cause inspection",
    items: ["HTML", "CSS", "JavaScript Fundamentals"],
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const testingProcess: ProcessStep[] = [
  {
    step: "01",
    title: "Understand Requirements",
    description:
      "Review product goals, user flows, specifications, and priority risk areas so testing focuses on what matters most.",
  },
  {
    step: "02",
    title: "Prepare Test Scenarios",
    description:
      "Design clear test scenarios and structured test cases covering happy paths, invalid inputs, and critical edge cases.",
  },
  {
    step: "03",
    title: "Execute Manual Tests",
    description:
      "Run systematic functional, UI, exploratory, and browser checks while inspecting DevTools logs and API responses.",
  },
  {
    step: "04",
    title: "Identify & Document Bugs",
    description:
      "Log reproducible defects with exact steps, expected vs. actual behavior, environment info, and visual evidence.",
  },
  {
    step: "05",
    title: "Deliver QA Report",
    description:
      "Provide a clean, actionable QA summary and support re-testing once fixes are deployed by your development team.",
  },
];

export interface ValuePillar {
  title: string;
  description: string;
}

export const whyWorkWithMe: ValuePillar[] = [
  {
    title: "Attention to Detail",
    description:
      "Careful inspection of both major functional flows and subtle UI, validation, and edge-case behaviors users actually notice.",
  },
  {
    title: "Structured Testing Approach",
    description:
      "Organized test cases and repeatable checklists ensure consistent coverage rather than random clicking.",
  },
  {
    title: "Clear Communication",
    description:
      "Direct, honest updates tailored for founders, product managers, and developers without unnecessary jargon.",
  },
  {
    title: "Detailed Bug Reproduction Steps",
    description:
      "Every issue is documented with clear steps, expected vs. actual outcomes, and evidence to minimize back-and-forth.",
  },
  {
    title: "Practical QA Documentation",
    description:
      "Clean spreadsheets, Jira-ready tickets, and Postman collections that your team can immediately use and maintain.",
  },
  {
    title: "Focus on User Experience",
    description:
      "Testing with a real user mindset—highlighting friction, confusing feedback states, and layout issues that affect trust.",
  },
];

export const projectTypesForForm = [
  "Manual Website Testing",
  "Functional & Regression Testing",
  "UI / UX & Cross-Browser Testing",
  "Test Case Design & Execution",
  "Basic REST API Testing (Postman)",
  "Ongoing Freelance QA Support",
  "Other / General Inquiry",
] as const;
