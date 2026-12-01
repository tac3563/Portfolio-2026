import type { CaseStudyContent, ProjectsContent, PublishedProject } from "@/types/content";

export const projects: ProjectsContent = {
  label: "Selected work",
  heading: "Projects",
  intro:
    "Client sites and my own products. Each one has a short write-up on why and how I built it.",
  viewCaseStudy: "View case study",
  comingSoon: "Coming soon",
  videoLabel: "Screen recording of the site in use",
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
          "Its old site didn't match that energy. The brief was a site as loud and unapologetic as the work, with the tagline “Designed to Disrupt”. As a non-profit, Unanima needed a site its small team could keep up to date without a developer.",
        ],
        approach: [
          "I built a custom WordPress theme from Framework's designs. Each section is a flexible content block, so the team can put together pages for programmes, events and campaigns from the same pieces the homepage uses.",
          "The motion carries the personality: a full-bleed hero video, a glitching logo lock-up, staggered card reveals and a scroll-driven wall of the charity's values with parallax photos of their artists. Lenis smooths the scroll so those moments land.",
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
            title: "Building a heavily art-directed design faithfully",
            body: "Framework's designs were bold and precise, with oversized type, layered imagery and motion on almost every section. The job was to match them closely at every screen size while keeping each block flexible enough for the team to reuse anywhere on the site.",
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
          "The site earned a CSS Design Awards Special Kudos in October 2026, with judges scoring it 7.63 across UI, UX and innovation, and it gives Unanima a home online that matches the confidence of its work. What I learned: on a design this bold, accessibility has to be part of the design conversation from the start, because by the build most of those decisions are already made. It's where I now start on my own projects, like Cue. I also learned that a CMS built around the client's team matters as much as the design.",
        metrics: [],
      },
    },
    {
      slug: "cue",
      status: "published",
      title: "Cue",
      summary:
        "A web app that helps you find something to watch across the streaming services you already have, and agree on it when you're watching with other people.",
      client: "Personal project",
      role: "Design & development",
      year: "2026",
      tags: ["NextJS", "TypeScript", "Postgres", "Playwright"],
      video: {
        mp4: "/projects/cue/scroll.mp4",
        poster: "/projects/cue/poster.webp",
      },
      links: [
        {
          label: "Visit site",
          href: "https://cue-web-app-delta-jet.vercel.app/",
        },
        { label: "View code", href: "https://github.com/tac3563/entertainment-web-app" },
      ],
      caseStudy: {
        brief: [
          "Cue started a year ago as a Frontend Mentor challenge, built to learn client-side state with React Query and Zustand. It worked, but nobody would have used it: the whole site sat behind a login, the TMDb key shipped in the browser bundle, search only filtered the 40 titles already loaded, and the age ratings were guessed from an “adult” flag.",
          "I rebuilt it around one job: helping people decide what to watch next. On your own, that means finding something good across all your streaming services at once, instead of scrolling each app in turn. With friends, family, partners or housemates, it also means agreeing on it. Swipe-to-match apps already exist for that, but nearly all of them are native apps that everyone has to download and sign up for. Cue is web-first, with no install and no account: open it and start browsing, or send a link to whoever you're watching with and you're voting in the browser within seconds.",
        ],
        approach: [
          "Every feature had to answer one of four questions: what's worth watching, can we watch it, will it suit tonight, and can we agree on it. That gave me Browse filtered to your services, where to watch in your country, trailers, a mood-based “Pick for me”, lists you can share and compare, and rooms where everyone swipes yes or no and only matches are shown. Anything that didn't help someone decide waited.",
          "I rebuilt it in Next.js 16 with Server Components, so TMDb is only ever called from the server and pages arrive already rendered. Your services and country live in cookies rather than localStorage, so the server can filter a page before it's sent, with no flash of everything first. Each kind of data is cached for as long as it stays true, and the personal parts stream in behind their own skeletons.",
          "I chose guests over accounts, because a sign-up screen would get in the way of opening Cue and finding something straight away, and of a friend joining from a link. The real needs behind accounts were lists that survive Safari clearing storage and the same lists on phone and laptop, so lists are saved to Postgres against an anonymous guest id, and a one-time link or QR code joins another device. Rooms poll every few seconds instead of using websockets: a group on a sofa needs updates in seconds, not milliseconds, and polling needs no extra service.",
        ],
        stack: [
          {
            name: "Next.js",
            reason:
              "Server Components call TMDb with a server-only key, and Cache Components keep trending and search for an hour and title details for a day, with anything personal streamed in behind Suspense.",
          },
          {
            name: "TypeScript & Zod",
            reason:
              "Zod validates every TMDb response into my own types, so the app treats an external API as untrusted input instead of trusting its shape.",
          },
          {
            name: "Neon Postgres & Drizzle",
            reason:
              "One database for rooms, votes, saved lists, device links and rate limits, with versioned migrations that run on production and staging deploys but never on pull request previews.",
          },
          {
            name: "TMDb & JustWatch",
            reason:
              "Titles, ratings, trailers, people and search, plus which services stream, rent or sell each title in each country.",
          },
          {
            name: "Vitest & Playwright",
            reason:
              "Unit and database tests cover room outcomes, list merging, picks and search. Playwright runs smoke tests, axe accessibility checks at desktop and mobile sizes, and a two-browser test where two people start a room and reach a match.",
          },
          {
            name: "Vercel & GitHub Actions",
            reason:
              "Vercel hosts the app and supplies the visitor's country for where to watch. Every pull request runs typecheck, lint, the tests against a real Postgres, a production build and the Playwright suite.",
          },
        ],
        challenges: [
          {
            title: "Lists that can't be lost, without accounts",
            body: "Lists save to the browser first, so a tap never waits on the network, then sync to the server in the background. Each save is compare-and-swap on a revision: a save from an out-of-date copy is refused, and the browser merges against the last copy both sides agreed on, so it can tell “removed here” from “added on my phone”. A final save goes out with keepalive as the tab closes.",
          },
          {
            title: "A device link that only works once",
            body: "Chat apps open links to build previews, so opening a device link only shows a confirmation. Confirming claims it with a single delete-and-return query, so two devices can never both use the same link.",
          },
          {
            title: "Votes that stay private",
            body: "Nobody should find out who turned down their film. The server only ever sends counts and matches, never anyone else's votes, and the room decides up front whether a match needs everyone or most people.",
          },
          {
            title: "Cached pages with personal parts",
            body: "Most of a page is the same for everyone and can be prerendered, but “On Netflix” badges and room counts belong to one person. Those parts stream in behind Suspense, so the page arrives instantly and nothing personal is ever cached for someone else.",
          },
          {
            title: "Opening it to the public",
            body: "Guest ids are free to make, so anonymous writes are rate limited by hashed IP in the database the app already has. The security headers include a Content Security Policy without nonces, because Next's nonces would force every page to render on demand and switch off caching.",
          },
        ],
        outcome:
          "Cue is a fast, public app you can open from a link and use straight away, on your own or with a group. Moving data, caching and secrets to the server removed most of the client code, and deciding the app's purpose first made it easy to say no to features. Saying no to accounts led to better engineering than adding them would have. Next, I'm running rooms with real groups to measure how long it takes to reach a first match.",
        metrics: [
          { value: "0.95s", label: "Home page LCP, down from 5.6s (measured locally)" },
          { value: "139", label: "Automated tests run on every pull request" },
          { value: "0", label: "axe accessibility violations on desktop and mobile" },
        ],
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
