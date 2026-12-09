import { z } from "zod";

// Validates the frontmatter of src/content/projects/*.md, so a missing or mistyped field fails the build.

export const projectVideoSchema = z.object({
  mp4: z.string(),
  webm: z.string().optional(),
  large: z
    .object({
      webm: z.string(),
      mp4: z.string(),
    })
    .optional(),
  poster: z.string(),
});

export const projectStackItemSchema = z.object({
  name: z.string(),
  reason: z.string(),
});

export const projectChallengeSchema = z.object({
  title: z.string(),
  body: z.string(),
});

export const projectFeatureSchema = z.object({
  title: z.string(),
  body: z.string(),
});

export const projectMetricSchema = z.object({
  value: z.string(),
  label: z.string(),
});

const projectSummarySchema = z.object({
  title: z.string(),
  order: z.number().int(),
  summary: z.string(),
  client: z.string(),
  role: z.string(),
  year: z.string(),
  tags: z.array(z.string()),
  award: z.string().optional(),
  video: projectVideoSchema.optional(),
});

const upcomingProjectSchema = projectSummarySchema.extend({
  status: z.literal("upcoming"),
});

// Up to three one-line takeaways shown above the video, for readers skimming the page
const projectHighlightsSchema = z.array(z.string()).max(3).default([]);

const publishedProjectSchema = projectSummarySchema.extend({
  status: z.literal("published"),
  highlights: projectHighlightsSchema,
  links: z.array(z.object({ label: z.string(), href: z.string() })),
  // A 1200×630 image for link previews
  shareImage: z.string().optional(),
  stack: z.array(projectStackItemSchema),
  challenges: z.array(projectChallengeSchema).default([]),
  metrics: z.array(projectMetricSchema).default([]),
});

// A project still being built: its page shows the plan instead of a finished case study.
const inDevelopmentProjectSchema = projectSummarySchema.extend({
  status: z.literal("in-development"),
  highlights: projectHighlightsSchema,
  links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  stack: z.array(projectStackItemSchema),
  features: z.array(projectFeatureSchema),
  challenges: z.array(projectChallengeSchema).default([]),
});

export const projectFrontmatterSchema = z.discriminatedUnion("status", [
  upcomingProjectSchema,
  inDevelopmentProjectSchema,
  publishedProjectSchema,
]);

// The `## Brief`, `## Approach` and `## Outcome` sections of a published project's body.
export const caseStudySectionsSchema = z.object({
  brief: z.string().min(1),
  approach: z.string().min(1),
  outcome: z.string().min(1),
});

// The `## Brief` and `## Architecture` sections of an in-development project's body.
export const developmentPlanSectionsSchema = z.object({
  brief: z.string().min(1),
  architecture: z.string().min(1),
});
