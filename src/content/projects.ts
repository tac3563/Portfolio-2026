import type { CaseStudyContent, ProjectsContent, PublishedProject } from "@/types/content";

export const projects: ProjectsContent = {
  label: "Selected work",
  heading: "Projects",
  intro:
    "Client sites and my own products. Each one has a short write-up on why and how I built it.",
  viewCaseStudy: "View case study",
  comingSoon: "Coming soon",
  videoLabel: "Screen recording of the site being scrolled",
  projects: [
    {
      slug: "unanima",
      status: "published",
      title: "Unanima",
      summary:
        "A bold, motion-led WordPress site for a charity that champions learning disabled and autistic artists.",
      client: "Unanima",
      role: "Developer",
      year: "2026",
      tags: ["WordPress", "GSAP", "Tailwind CSS"],
      award: "CSSDA Special Kudos",
      video: {
        mp4: "/projects/unanima/scroll.mp4",
        poster: "/projects/unanima/poster.webp",
      },
      links: [
        { label: "Visit site", href: "https://www.unanima.uk/" },
        { label: "View award", href: "https://www.cssdesignawards.com/sites/unanima/50324/" },
      ],
      caseStudy: {
        brief: [
          "Unanima is a registered charity and Arts Council England National Portfolio Organisation based in the East Midlands. Since 2006 it has developed learning disabled and autistic artists, toured devised theatre, run the OneFest fringe festival and campaigned through OneConversation, all under one belief: culture can't thrive until everyone can create it.",
          "Its old site didn't match that energy. The brief was a site as loud and unapologetic as the work, with the tagline “Designed to Disrupt”, that still stays clear and usable for the artists and audiences it exists for. As a non-profit, Unanima needed a site its small team could keep up to date without a developer.",
        ],
        approach: [
          "I built a custom WordPress theme from Framework's designs. Each section is a flexible content block, so the team can put together pages for programmes, events and campaigns from the same pieces the homepage uses.",
          "The motion carries the personality: a full-bleed hero video, a glitching logo lock-up, staggered card reveals and a scroll-driven wall of the charity's values with parallax photos of their artists. Lenis smooths the scroll so those moments land, and everything falls back to a calm, static page when someone asks for reduced motion.",
        ],
        stack: [
          {
            name: "WordPress",
            reason:
              "The charity's team already knew it, and a custom theme with flexible content blocks lets them run the site without paying for developer time.",
          },
          {
            name: "GSAP",
            reason:
              "ScrollTrigger runs the scroll-linked reveals and the values wall, with precise control over timing, easing and cleanup.",
          },
          {
            name: "Lenis",
            reason:
              "Smooth scrolling that stays in sync with ScrollTrigger, so the parallax and pinned moments feel deliberate rather than jumpy.",
          },
          {
            name: "Tailwind CSS",
            reason:
              "Kept a heavily art-directed design consistent across dozens of blocks, and purges down to a small stylesheet.",
          },
          {
            name: "Contact Form 7 & Turnstile",
            reason:
              "Enquiry and booking forms the team can edit themselves, protected from spam by Cloudflare Turnstile instead of a CAPTCHA puzzle.",
          },
        ],
        challenges: [
          {
            title: "Making disruptive design accessible",
            body: "The audience includes learning disabled and autistic people, so the bold visuals couldn't come at the cost of clarity. I kept copy in plain, readable type, made sure the motion never blocks content, and honoured prefers-reduced-motion throughout.",
          },
          {
            title: "Heavy media on a charity budget",
            body: "The site leans on video and large photos of performances. Lazy-loading, responsive images and compressed hero video keep it fast without the client paying for a premium media host.",
          },
          {
            title: "Handing over to a non-technical team",
            body: "Every animated section had to keep working however the team fills it in, whatever the copy length or number of cards, so the animations are built from the content rather than hard-coded to it.",
          },
        ],
        outcome:
          "The site earned a CSS Design Awards Special Kudos in October 2026, with judges scoring it 7.63 across UI, UX and innovation, and it gives Unanima a home online that matches the confidence of its work. What I learned: ambitious motion and accessibility aren't a trade-off when reduced motion and readable content are planned from the start, and a CMS built around the client's team matters as much as the design.",
        metrics: [],
      },
    },
    {
      slug: "cue",
      status: "published",
      title: "Cue",
      summary:
        "A web app that helps friends, family, partners and housemates decide what to watch together on the streaming services they already pay for.",
      client: "Personal project",
      role: "Design & development",
      year: "2026",
      tags: ["NextJS", "TypeScript", "TMDb API"],
      video: {
        mp4: "/projects/cue/scroll.mp4",
        poster: "/projects/cue/poster.webp",
      },
      links: [
        {
          label: "Visit site",
          href: "https://entertainment-web-kokamqvg3-toms-projects-5141989b.vercel.app/",
        },
        { label: "View code", href: "https://github.com/tac3563/entertainment-web-app" },
      ],
      caseStudy: {
        brief: [
          "Cue started a year ago as a Frontend Mentor project, built to learn how to manage complex state from an API on the front end with Zustand and React Query.",
          "I wanted to turn it into something people would actually use, so I redesigned and re-architected it around one job: helping friends, family, partners and housemates decide what to watch together on the streaming services they already have.",
        ],
        approach: [
          "I rebuilt it in Next.js 16 with a new brand and a dark Midnight theme, built on Tailwind theme tokens. Pages are server-rendered from TMDb data and cached for as long as each kind of data stays true: trending and search hourly, title details daily. Each section streams in behind its own skeleton.",
          "I deliberately kept it lightweight, with no database and no sign-in, so it stays fast and easy to share: send someone a link and they can start choosing straight away. Title pages show ratings, runtime and where to watch in your country, search lives in the URL, and the watchlist is saved in the browser.",
        ],
        stack: [
          {
            name: "Next.js",
            reason:
              "Server Components call TMDb on the server, and Cache Components keep each kind of data for as long as it stays true, so pages are fast without a back end of my own.",
          },
          {
            name: "TypeScript & Zod",
            reason:
              "Zod validates every TMDb response into my own types, so the app treats an external API as untrusted input instead of trusting its shape.",
          },
          {
            name: "TMDb & JustWatch",
            reason:
              "Ratings, genres, trending titles and trailers, plus which services carry each title in each country.",
          },
          {
            name: "Upstash Redis",
            reason:
              "Watch together keeps each room's votes in a short-lived key, so friends can pick a title together from a shared link with no database or accounts.",
          },
          {
            name: "Vitest & Playwright",
            reason:
              "Unit tests cover the data mappers and watchlist logic, and end-to-end tests cover browsing, title pages, the watchlist and sharing.",
          },
          {
            name: "Vercel",
            reason:
              "Hosts the app, supplies the visitor's country for where to watch, and tracks Core Web Vitals with Speed Insights. GitHub Actions runs the checks on every pull request.",
          },
        ],
        challenges: [
          {
            title: "Where to watch, for the right country",
            body: "Streaming catalogues differ by country, so Cue uses the visitor's location on Vercel, falls back to the UK, and lets people change it. Services are grouped into stream, rent and buy.",
          },
          {
            title: "A watchlist without accounts",
            body: "The watchlist is saved in the browser and synced across tabs, so it's useful from the first visit, and can move to an account later.",
          },
        ],
        outcome:
          "Cue is a fast, public app you can open from a link and use straight away. Moving data, caching and secrets to the server removed most of the client code, and deciding the app's purpose first made it easy to say no to features. In future I want to add more persistence, like saved lists, without adding friction: nobody should have to sign up before they can use it.",
        metrics: [],
      },
    },
    {
      slug: "project-three",
      status: "upcoming",
      title: "Project three",
      summary: "Placeholder: an agency build launching soon. Case study to follow.",
      client: "Placeholder client",
      role: "Front-end developer",
      year: "2026",
      tags: ["WordPress", "ACF", "GSAP"],
      video: {
        mp4: "/projects/project-three/scroll.mp4",
        poster: "/projects/project-three/poster.webp",
      },
    },
  ],
};

export const caseStudy: CaseStudyContent = {
  backToWork: "Back to work",
  work: "Work",
  client: "Client",
  role: "Role",
  year: "Year",
  brief: "The brief",
  approach: "Approach",
  stack: "Stack",
  challenges: "Challenges",
  outcome: "Outcome",
  nextProject: "Next project",
  opensInNewTab: "(opens in a new tab)",
};

export const publishedProjects: PublishedProject[] = projects.projects.filter(
  (project): project is PublishedProject => project.status === "published",
);

export function findPublishedProject(slug: string): PublishedProject | undefined {
  return publishedProjects.find((project) => project.slug === slug);
}

export function findNextProject(slug: string): PublishedProject {
  const index = publishedProjects.findIndex((project) => project.slug === slug);

  return publishedProjects[(index + 1) % publishedProjects.length];
}
