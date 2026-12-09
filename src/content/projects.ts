import type { CaseStudyContent, ProjectsContent } from "@/types/content";

export const projects: ProjectsContent = {
  label: "Selected work",
  heading: "Projects",
  intro:
    "Client sites and my own products. Each one has a short write-up on why and how I built it.",
  viewCaseStudy: "View case study",
  comingSoon: "Coming soon",
  inDevelopment: "In development",
  videoLabel: "Screen recording of {title} in use",
  playVideo: "Play the {title} recording",
  pauseVideo: "Pause the {title} recording",
};

export const caseStudy: CaseStudyContent = {
  backLink: { href: "/#work", destination: "Work", text: "Back to work" },
  client: "Client",
  role: "Role",
  year: "Year",
  brief: "The brief",
  approach: "Approach",
  stack: "Stack",
  challenges: "Challenges",
  outcome: "Outcome",
  nextProject: "Next project",
  shareImageAlt: "{title}, a case study by Tom Cox",
  inDevelopment: "In development",
  highlights: "In short",
  building: "What I'm building",
  features: "Key features",
  architecture: "Architecture",
  problems: "Problems to solve",
};
