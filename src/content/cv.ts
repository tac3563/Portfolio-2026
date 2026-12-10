import type { CvContent } from "@/types/content";

export const cv: CvContent = {
  metaTitle: "CV",
  metaDescription:
    "The CV of Tom Cox, a full-stack developer in Nottingham with five years' experience in Laravel, React, Next.js and WordPress.",
  label: "Curriculum vitae",
  role: "Full-stack developer",
  summary:
    "Full-stack developer with five years' experience, now at Framework in Nottingham, building Laravel apps, WordPress and Statamic sites, and Next.js frontends. I work with AI tools every day, with typed code, tests and CI as the guardrails.",
  contactLabel: "Contact",
  email: "contact@tomcoxdev.co.uk",
  experienceHeading: "Experience",
  experience: [
    {
      title: "Developer",
      company: "Framework Design Agency",
      location: "Nottingham",
      start: "Nov 2025",
      end: "Present",
      summary:
        "Client sites and apps in WordPress, Statamic, Laravel and Next.js, from Figma designs to launch.",
      achievements: [
        "Built Unanima's custom WordPress theme, with content blocks the charity's team builds its own pages from, recognised with a CSSDA Special Kudos.",
        "Build Laravel and Statamic sites, and WordPress themes that follow the same Laravel-style architecture with MVC and Action classes.",
        "Review pull requests for a development team of up to nine.",
        "Built Vue tools for client sites, such as a multi-step water-saving calculator with a gated form, custom API routes and emails.",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Cite",
      location: "Leicester",
      start: "Feb 2022",
      end: "Nov 2025",
      summary: "My first agency role, progressing from junior to owning client sites end to end.",
      achievements: [
        "Led accessibility audits for all existing clients, then made the fixes to meet the European Accessibility Act.",
        "Built the agency's own website as sole lead developer, including its interactions.",
        "Worked on e-commerce for the Harvard Graduate School of Design and on the Harvard School of Public Health site.",
        "Wrote articles on web accessibility, including the agency's most-engaged post of the year.",
        "Ran Lunch and Learn sessions showing designers, account managers and other stakeholders how we build for the web.",
      ],
    },
  ],
  projectsHeading: "Selected projects",
  projects: [
    {
      title: "Cue",
      description:
        "A Next.js 16 app for choosing what to watch across your streaming services, with group voting rooms. LCP down from 5.6s to 0.95s, 139 automated tests.",
      href: "/projects/cue",
    },
    {
      title: "Studio Booking Platform",
      description:
        "In development. A multi-tenant Laravel, Vue and Stripe platform for studios to run classes, credits and payments, with a ledger, row locks and a test for every rule.",
      href: "/projects/studio-booking-platform",
    },
  ],
  skillsHeading: "Skills",
  skills: [
    {
      label: "Back end",
      skills: ["Laravel", "PHP 8", "PostgreSQL", "MySQL", "REST APIs", "Queues", "Pest"],
    },
    {
      label: "Front end",
      skills: ["TypeScript", "React", "Next.js", "Vue", "Inertia", "Tailwind CSS", "GSAP"],
    },
    { label: "CMS", skills: ["WordPress", "ACF", "Statamic"] },
    {
      label: "Quality",
      skills: ["WCAG 2.2", "Core Web Vitals", "Playwright", "Vitest", "GitHub Actions"],
    },
  ],
  educationHeading: "Education",
  education: ["BSc Sport Psychology and Coaching Sciences, Bournemouth University (2016–2020)"],
  downloadPdf: "Download PDF",
  share: "Share",
  shareTitle: "Tom Cox, full-stack developer: CV",
  shareText: "Tom Cox's CV",
  linkCopied: "Link copied",
  shareFailed: "Couldn't share. Copy the address from your browser instead.",
  actionsLabel: "CV actions",
  backLink: { href: "/#contact", destination: "Contact", text: "Back to contact" },
  download: {
    metaTitle: "Downloading CV",
    label: "Curriculum vitae",
    heading: "Your download is starting",
    body: "Thanks for taking a look. If the PDF doesn't download in a few seconds, use the link below.",
    fallbackLink: "Download the PDF",
    backLink: { href: "/cv", destination: "CV", text: "Back to CV" },
  },
};
