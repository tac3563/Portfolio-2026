import type { z } from "zod";
import type {
  caseStudySectionsSchema,
  developmentPlanSectionsSchema,
  projectChallengeSchema,
  projectFeatureSchema,
  projectFrontmatterSchema,
  projectMetricSchema,
  projectStackItemSchema,
  projectVideoSchema,
} from "@/lib/project-schema";
import type { Link } from "@/types/site";

export type CommonContent = {
  skipToContent: string;
  opensInNewTab: string;
};

export type HeroContent = {
  name: string;
  introLead: string;
  intro: string;
  availability: string;
  localTime: string;
  timeZone: string;
  timeZoneLabel: string;
  contact: Link;
};

export type HeaderContent = {
  navLabel: string;
  menu: string;
  openMenu: string;
  closeMenu: string;
};

export type FooterContent = {
  backToTop: string;
};

export type Service = {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  file: string;
  language: string;
  code: string[];
};

export type ServicesContent = {
  label: string;
  heading: string;
  intro: string;
  services: Service[];
};

export type ProjectVideo = z.infer<typeof projectVideoSchema>;

export type ProjectStackItem = z.infer<typeof projectStackItemSchema>;

export type ProjectChallenge = z.infer<typeof projectChallengeSchema>;

export type ProjectFeature = z.infer<typeof projectFeatureSchema>;

export type ProjectMetric = z.infer<typeof projectMetricSchema>;

type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;

/** A project as cards and links show it, without its case study. */
export type ProjectSummary = Pick<
  ProjectFrontmatter,
  "status" | "title" | "summary" | "client" | "role" | "year" | "tags" | "award" | "video"
> & {
  slug: string;
};

/** Brief, approach and outcome are HTML rendered from the project's Markdown. */
export type CaseStudy = z.infer<typeof caseStudySectionsSchema> & {
  stack: ProjectStackItem[];
  challenges: ProjectChallenge[];
  metrics: ProjectMetric[];
};

export type PublishedProject = ProjectSummary & {
  status: "published";
  links: Link[];
  highlights: string[];
  shareImage?: string;
  caseStudy: CaseStudy;
};

/** Brief and architecture are HTML rendered from the project's Markdown. */
export type DevelopmentPlan = z.infer<typeof developmentPlanSectionsSchema> & {
  stack: ProjectStackItem[];
  features: ProjectFeature[];
  challenges: ProjectChallenge[];
};

export type InDevelopmentProject = ProjectSummary & {
  status: "in-development";
  links: Link[];
  highlights: string[];
  plan: DevelopmentPlan;
};

/** A project with its own page: a finished case study or the plan for one in development. */
export type ProjectWithPage = PublishedProject | InDevelopmentProject;

export type ProjectsContent = {
  label: string;
  heading: string;
  intro: string;
  viewCaseStudy: string;
  comingSoon: string;
  inDevelopment: string;
  videoLabel: string;
  playVideo: string;
  pauseVideo: string;
};

export type CaseStudyContent = {
  backLink: BackLink;
  client: string;
  role: string;
  year: string;
  brief: string;
  approach: string;
  stack: string;
  challenges: string;
  outcome: string;
  nextProject: string;
  shareImageAlt: string;
  inDevelopment: string;
  highlights: string;
  building: string;
  features: string;
  architecture: string;
  problems: string;
};

export type AboutStat = {
  value: number;
  suffix?: string;
  label: string;
};

export type AboutContent = {
  label: string;
  heading: string;
  intro: string;
  photoAlt: string;
  photoCaption: string;
  stats: AboutStat[];
};

export type ContactTopic = {
  id: string;
  label: string;
};

export type ContactErrorMessages = {
  nameRequired: string;
  nameTooLong: string;
  emailRequired: string;
  emailInvalid: string;
  topicRequired: string;
  messageTooShort: string;
  messageTooLong: string;
};

export type ContactContent = {
  label: string;
  heading: string;
  intro: string;
  detailsLabel: string;
  statusLabel: string;
  status: string;
  basedLabel: string;
  based: string;
  elsewhereLabel: string;
  cvLabel: string;
  cvLink: string;
  formLabel: string;
  greeting: string;
  namePrompt: string;
  nameLabel: string;
  namePlaceholder: string;
  topicPrompt: string;
  topicLegend: string;
  topics: ContactTopic[];
  emailPrompt: string;
  emailLabel: string;
  emailPlaceholder: string;
  messagePrompt: string;
  messageLabel: string;
  messagePlaceholder: string;
  signOff: string;
  honeypotLabel: string;
  submit: string;
  sending: string;
  errorSummaryHeading: string;
  sendFailed: string;
  errors: ContactErrorMessages;
  sentStamp: string;
  sentHeading: string;
  sentBody: string;
  sendAnother: string;
  emailSubject: string;
};

export type NotFoundContent = {
  title: string;
  label: string;
  heading: string;
  body: string;
  homeLink: string;
};

export type CvRole = {
  title: string;
  company: string;
  location?: string;
  start: string;
  end: string;
  summary: string;
  achievements: string[];
};

export type CvSkillGroup = {
  label: string;
  skills: string[];
};

export type CvProject = {
  title: string;
  description: string;
  href: string;
};

export type BackLink = {
  href: string;
  destination: string;
  text: string;
};

export type CvDownloadContent = {
  metaTitle: string;
  label: string;
  heading: string;
  body: string;
  fallbackLink: string;
  backLink: BackLink;
};

export type CvContent = {
  metaTitle: string;
  metaDescription: string;
  label: string;
  role: string;
  summary: string;
  contactLabel: string;
  email: string;
  experienceHeading: string;
  experience: CvRole[];
  projectsHeading: string;
  projects: CvProject[];
  skillsHeading: string;
  skills: CvSkillGroup[];
  educationHeading: string;
  education: string[];
  downloadPdf: string;
  share: string;
  shareTitle: string;
  shareText: string;
  linkCopied: string;
  shareFailed: string;
  actionsLabel: string;
  backLink: BackLink;
  download: CvDownloadContent;
};
