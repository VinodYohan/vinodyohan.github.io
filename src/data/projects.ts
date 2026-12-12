export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectPlaceholderMeta {
  code: string;
  artifactType: string;
  focusAreas: string[];
  environmentLabel: string;
}

export interface QAProject {
  slug: string;
  title: string;
  category: string;
  projectType: string;
  isCollaborative?: boolean;
  shortDescription: string;
  fullOverview: string;
  testingScope: string[];
  deliverables: string[];
  technologies: string[];
  highlights: string[];
  /**
   * Add your actual GitHub repository URL here when ready.
   * Keep null when no public repository link is supplied.
   */
  githubUrl: string | null;
  /**
   * Add real screenshot files in /public/projects/ and reference them here.
   * When empty, a structured QA artifact preview placeholder is displayed.
   */
  screenshots: ProjectScreenshot[];
  placeholderPreview: ProjectPlaceholderMeta;
}

export const qaProjects: QAProject[] = [
  {
    slug: "cargills-online-manual-testing",
    title: "Cargills Online Manual Testing Project",
    category: "E-Commerce Web QA",
    projectType: "Manual QA Documentation",
    shortDescription:
      "Comprehensive manual functional testing of an online grocery e-commerce platform, covering 80+ structured test cases, documentation, and bug reporting.",
    fullOverview:
      "An end-to-end manual quality assurance study focused on core e-commerce user journeys on Cargills Online. The work emphasizes systematic test case authoring, positive and negative scenario coverage, UI consistency checks, and reproducible defect documentation with supporting evidence where available.",
    testingScope: [
      "User authentication, account flows, and session handling",
      "Product catalog browsing, search, and category filtering",
      "Shopping cart updates, quantity validation, and checkout flows",
      "Form validation, error handling, and edge-case inputs",
    ],
    deliverables: [
      "80+ structured manual test cases in spreadsheet format",
      "Functional test execution logs and status tracking",
      "Clear bug reports with reproduction steps and severity notes",
      "Supporting visual evidence and screenshots where available",
    ],
    technologies: [
      "Manual Testing",
      "Functional Testing",
      "Test Case Design",
      "Microsoft Excel",
      "Chrome DevTools",
      "Bug Reporting",
    ],
    highlights: [
      "80+ test cases organized by functional module",
      "Covers positive, negative, and boundary input scenarios",
      "Structured defect documentation prepared for developer handoff",
    ],
    githubUrl: null,
    screenshots: [],
    placeholderPreview: {
      code: "QA-PROJ-01",
      artifactType: "80+ Test Case Suite & Bug Documentation",
      focusAreas: ["Search & Filter", "Cart Flows", "Checkout Validation"],
      environmentLabel: "Web Application • Manual QA",
    },
  },
  {
    slug: "opencart-testing-project",
    title: "OpenCart Testing Project",
    category: "E-Commerce QA",
    projectType: "Manual & Automation Practice",
    shortDescription:
      "Functional and manual testing of the OpenCart e-commerce storefront alongside foundational test automation examples where available.",
    fullOverview:
      "A structured QA practice project centered on OpenCart's storefront workflows. Manual functional testing was used to validate core retail journeys, complemented by introductory automation scripts to explore repeatable regression checks where available.",
    testingScope: [
      "Registration, login, and customer account management",
      "Product listing, product detail pages, and wishlists",
      "Cart operations, coupon input behavior, and checkout steps",
      "Exploratory checks for UI alignment and broken states",
    ],
    deliverables: [
      "Manual functional test scenarios and execution checklists",
      "Defect notes documenting observed functional and UI issues",
      "Automation testing examples for core repeatable flows where available",
    ],
    technologies: [
      "Manual Testing",
      "Functional Testing",
      "Regression Testing",
      "Playwright Fundamentals",
      "Chrome DevTools",
    ],
    highlights: [
      "Combines structured manual verification with foundational automation examples",
      "Focuses on high-priority customer storefront journeys",
      "Documented test scenarios designed for repeatability",
    ],
    githubUrl: null,
    screenshots: [],
    placeholderPreview: {
      code: "QA-PROJ-02",
      artifactType: "Functional Test Plan & Automation Samples",
      focusAreas: ["Storefront Flows", "Account Modules", "Regression Checks"],
      environmentLabel: "OpenCart • Manual + Automation",
    },
  },
  {
    slug: "parabank-testing-project",
    title: "ParaBank Testing Project",
    category: "Banking Web App QA",
    projectType: "Manual Testing & Test Design",
    shortDescription:
      "Manual testing and structured test case design for the ParaBank demo banking application, supported by automation examples where available.",
    fullOverview:
      "A focused QA project testing financial-style web application workflows in ParaBank. Special attention was given to structured test case design, input validation, account transaction flows, and exploratory checks, supplemented by automation examples where available.",
    testingScope: [
      "Customer registration, login, and credential validation",
      "Account overview, balance display, and transaction history",
      "Fund transfers, bill pay forms, and invalid input handling",
      "End-to-end sanity checks across core banking menus",
    ],
    deliverables: [
      "Modular test case sheets covering positive and negative paths",
      "Manual execution documentation and issue observations",
      "Introductory automation examples where available",
    ],
    technologies: [
      "Manual Testing",
      "Test Case Design",
      "Functional Testing",
      "Playwright Fundamentals",
      "Microsoft Excel",
    ],
    highlights: [
      "Emphasis on form validation and transaction workflow accuracy",
      "Clear separation of preconditions, test steps, and expected results",
      "Paired manual test design with automation examples where available",
    ],
    githubUrl: null,
    screenshots: [],
    placeholderPreview: {
      code: "QA-PROJ-03",
      artifactType: "Test Case Matrix & Workflow Validation",
      focusAreas: ["Auth & Security Forms", "Fund Transfers", "Bill Pay"],
      environmentLabel: "ParaBank • Web QA",
    },
  },
  {
    slug: "sri-lanka-railways-testing",
    title: "Sri Lanka Railways Testing Project",
    category: "Public Service Web QA",
    projectType: "Website Testing & Playwright",
    shortDescription:
      "Website testing of Sri Lanka Railways user journeys combined with Playwright automation fundamentals for core navigation and search checks.",
    fullOverview:
      "A practical web quality assessment of the Sri Lanka Railways web experience. The project pairs manual website testing—evaluating usability, navigation clarity, and schedule lookup flows—with foundational Playwright scripts to practice browser-level verification.",
    testingScope: [
      "Homepage navigation, menu links, and informational pages",
      "Train schedule search inputs and result presentation",
      "UI responsiveness and layout readability across viewports",
      "Foundational Playwright test scripts for key user flows",
    ],
    deliverables: [
      "Manual website testing notes covering usability and functional flows",
      "Playwright fundamentals test scripts for repeatable browser checks",
      "Documented UI and functional observations",
    ],
    technologies: [
      "Manual Testing",
      "UI Testing",
      "Playwright Fundamentals",
      "JavaScript Fundamentals",
      "Chrome DevTools",
    ],
    highlights: [
      "Real-world public service website evaluation",
      "Applies Playwright fundamentals alongside manual exploratory checks",
      "Focuses on everyday commuter usability and clarity",
    ],
    githubUrl: null,
    screenshots: [],
    placeholderPreview: {
      code: "QA-PROJ-04",
      artifactType: "Web Testing & Playwright Fundamentals",
      focusAreas: ["Schedule Lookup", "Navigation", "Playwright Scripts"],
      environmentLabel: "Public Web Portal • Manual + Playwright",
    },
  },
  {
    slug: "postman-api-testing",
    title: "Postman API Testing Project",
    category: "REST API QA",
    projectType: "API Testing & Validation",
    shortDescription:
      "REST API testing using Postman covering HTTP request execution, status code checks, response payload validation, and structured API test scenarios.",
    fullOverview:
      "A practical API quality assurance project built in Postman to verify RESTful endpoints independently of the frontend UI. The project documents request setups, parameter handling, status code assertions, and response body validation across positive and negative API scenarios.",
    testingScope: [
      "CRUD operations across GET, POST, PUT, PATCH, and DELETE endpoints",
      "HTTP status code verification and error response handling",
      "JSON response structure, field types, and data consistency checks",
      "Negative test scenarios for missing, invalid, or malformed payloads",
    ],
    deliverables: [
      "Organized Postman collections and reusable request scenarios",
      "Request and response validation checklists",
      "API test scenario documentation for positive and negative cases",
    ],
    technologies: [
      "Postman",
      "API Testing",
      "REST APIs",
      "JSON Validation",
      "HTTP Status Verification",
    ],
    highlights: [
      "Validates backend behavior beyond surface-level UI checks",
      "Covers both expected responses and invalid request edge cases",
      "Structured collections designed for clear review and re-execution",
    ],
    githubUrl: null,
    screenshots: [],
    placeholderPreview: {
      code: "QA-PROJ-05",
      artifactType: "Postman Collection & Response Validation",
      focusAreas: ["GET / POST / PUT", "Status Codes", "JSON Schema Checks"],
      environmentLabel: "REST API • Postman",
    },
  },
  {
    slug: "medimate-academic-project",
    title: "MediMate",
    category: "Healthcare Web / App Concept",
    projectType: "Collaborative University Team Project",
    isCollaborative: true,
    shortDescription:
      "A collaborative university team project where I contributed to UI/UX design refinement and manual testing to improve interface clarity and flow reliability.",
    fullOverview:
      "MediMate was developed as a collaborative academic team project during my Software Engineering degree. Within the team, my contribution focused on UI/UX feedback, usability refinement, and manual testing of key screens and user interactions to help the team identify layout and functional issues early.",
    testingScope: [
      "UI/UX review of screen hierarchy, readability, and user flows",
      "Manual functional testing of implemented team features",
      "Usability feedback on form inputs, navigation, and error states",
      "Collaborative defect tracking and verification with teammates",
    ],
    deliverables: [
      "UI/UX design contributions and interface usability feedback",
      "Manual test checks across collaborative feature builds",
      "Bug notes and re-verification after team fixes",
    ],
    technologies: [
      "UI Testing",
      "Usability Testing",
      "Manual Testing",
      "HTML",
      "CSS",
      "Team Collaboration",
    ],
    highlights: [
      "Collaborative university team project (academic setting)",
      "Contributed directly to UI/UX clarity and manual feature testing",
      "Hands-on experience communicating quality feedback to developers",
    ],
    githubUrl: null,
    screenshots: [],
    placeholderPreview: {
      code: "QA-PROJ-06",
      artifactType: "UI/UX Contribution & Collaborative QA",
      focusAreas: ["UI/UX Review", "Usability Flows", "Academic Team QA"],
      environmentLabel: "University Team Project",
    },
  },
];

export function getProjectBySlug(slug: string): QAProject | undefined {
  return qaProjects.find((project) => project.slug === slug);
}
