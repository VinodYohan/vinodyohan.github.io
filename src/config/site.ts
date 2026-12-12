export const siteConfig = {
  name: "Vinod Yohan",
  monogram: "VY",
  professionalTitle: "Freelance Manual QA Tester | Software Quality Assurance Engineer",
  shortRole: "Freelance Manual QA Tester",
  education: "Software Engineering Graduate",
  availabilityLabel: "Available for Freelance Projects",
  seoTitle: "Vinod Yohan | Freelance Manual QA Tester",
  seoDescription:
    "Freelance Manual QA Tester specializing in website testing, functional testing, test cases, bug reporting, and API testing.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com",
  profileImage: "/images/vinod-yohan.jpg",
  /**
   * Add a path to a real CV PDF inside /public (e.g. "/cv/Vinod-Yohan-QA-CV.pdf")
   * to automatically enable the "Download CV" button in the Hero section.
   */
  cvUrl: "",
  navItems: [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Services", href: "/#services" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;

export const contactConfig = {
  email: "venuravinodyohan2003@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/vinod-yohan/",
  linkedinLabel: "linkedin.com/in/vinod-yohan",
  /**
   * Add your real GitHub profile URL here once ready (e.g. "https://github.com/your-username").
   * Leave empty to display a clearly labeled placeholder instead of a fabricated link.
   */
  githubUrl: "",
  githubLabel: "GitHub profile (add URL in src/config/site.ts)",
  whatsappDisplay: "071 377 5375",
  whatsappUrl: "https://wa.me/94713775375",
  phoneDisplay: "076 049 5704",
  phoneHref: "tel:+94760495704",
  /**
   * Configure NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env.local (e.g. https://formspree.io/f/xxxxxxxx)
   * to enable live form submissions via Formspree.
   */
  formspreeEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "",
} as const;
