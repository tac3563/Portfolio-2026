---
status: published
title: Cue
order: 2
summary: A web app that helps you find something to watch across the streaming services you already have, and agree on it when you're watching with other people.
client: Personal project
role: Design & development
year: "2026"
highlights:
  - "A Frontend Mentor challenge rebuilt as a public Next.js 16 app you can use from a link, with no account"
  - "Lists that sync across devices without sign-up, and group rooms where only the matches are shown"
  - "Home page LCP down from 5.6s to 0.95s, with 139 automated tests and zero axe violations"
tags:
  - Next.js
  - TypeScript
  - Postgres
  - Drizzle
  - Playwright
video:
  mp4: /projects/cue/scroll.mp4
  large:
    webm: /projects/cue/scroll-1440.webm
    mp4: /projects/cue/scroll-1440.mp4
  poster: /projects/cue/poster.webp
shareImage: /projects/cue/share.jpg
links:
  - label: Visit site
    href: https://cue.tomcoxdev.co.uk/
  - label: View code
    href: https://github.com/tac3563/entertainment-web-app
stack:
  - name: Next.js
    reason: Server Components call TMDb with a server-only key, and Cache Components keep trending and search for an hour and title details for a day, with anything personal streamed in behind Suspense.
  - name: TypeScript & Zod
    reason: Zod validates every TMDb response into my own types, so the app treats an external API as untrusted input instead of trusting its shape.
  - name: Neon Postgres & Drizzle
    reason: One database for rooms, votes, saved lists, device links and rate limits, with versioned migrations that run on production and staging deploys but never on pull request previews.
  - name: TMDb & JustWatch
    reason: Titles, ratings, trailers, people and search, plus which services stream, rent or sell each title in each country.
  - name: Vitest & Playwright
    reason: Unit and database tests cover room outcomes, list merging, picks and search. Playwright runs smoke tests, axe accessibility checks at desktop and mobile sizes, and a two-browser test where two people start a room and reach a match.
  - name: Vercel & GitHub Actions
    reason: Vercel hosts the app and supplies the visitor's country for where to watch. Every pull request runs typecheck, lint, the tests against a real Postgres, a production build and the Playwright suite.
challenges:
  - title: Lists that can't be lost, without accounts
    body: "Lists save to the browser first, so a tap never waits on the network, then sync to the server in the background. Each save is compare-and-swap on a revision: a save from an out-of-date copy is refused, and the browser merges against the last copy both sides agreed on, so it can tell “removed here” from “added on my phone”. A final save goes out with keepalive as the tab closes."
  - title: A device link that only works once
    body: Chat apps open links to build previews, so opening a device link only shows a confirmation. Confirming claims it with a single delete-and-return query, so two devices can never both use the same link.
  - title: Votes that stay private
    body: Nobody should find out who turned down their film. The server only ever sends counts and matches, never anyone else's votes, and the room decides up front whether a match needs everyone or most people.
  - title: Cached pages with personal parts
    body: Most of a page is the same for everyone and can be prerendered, but “On Netflix” badges and room counts belong to one person. Those parts stream in behind Suspense, so the page arrives instantly and nothing personal is ever cached for someone else.
  - title: Images that arrived but didn't paint
    body: "Mobile Lighthouse scored the main pages 85–88. Measuring instead of guessing showed the LCP images arriving in about 35ms but painting at about 380ms, because React reveals streamed Suspense boundaries at least 300ms apart, even prerendered ones. I moved each page's LCP element into the static shell and stream only the text into headings that have already painted, and sent title backdrops through Next's image optimiser as AVIF, falling back to TMDb's JPEG if the free plan's allowance runs out. Shared lists moved from the query string into the path, so they render without a boundary at all. Every page now scores 92–100 on mobile."
  - title: Smaller images, without softer ones
    body: "Measuring what each phone actually downloads showed cards fetching TMDb's 1280px JPEGs: on a high-density screen, Next.js asks for a size just past my loader's 780px cut-off, and Lighthouse missed it because it emulates a 1.75× screen. My first fix served the 780px image for every request up to 1080px. The numbers looked great, but a 2× tablet was left with 1.4 device pixels per CSS pixel and visibly softer images. I reverted it and made quality a hard rule: never serve less than about 94% of the pixels an image asks for. With the cut-off back at 828px, the home page on a ~2.6× Android phone drops from 2.70MB to 2.08MB, and iPhones keep the full-size images their screens need."
  - title: Opening it to the public
    body: Guest ids are free to make, so anonymous writes are rate limited by hashed IP in the database the app already has. The security headers include a Content Security Policy without nonces, because Next's nonces would force every page to render on demand and switch off caching.
metrics:
  - value: 0.95s
    label: Home page LCP, down from 5.6s (measured locally)
  - value: "139"
    label: Automated tests run on every pull request
  - value: "0"
    label: axe accessibility violations on desktop and mobile
---

## Brief

Cue started a year ago as a Frontend Mentor challenge, built to learn client-side state with React Query and Zustand. It worked, but nobody would have used it: the whole site sat behind a login, the TMDb key shipped in the browser bundle, search only filtered the 40 titles already loaded, and the age ratings were guessed from an “adult” flag. Films and TV shows with the same id clashed in the watchlist, nothing appeared until a client-side fetch finished, and there were no title pages or URLs you could share.

I rebuilt it around one job: helping people decide what to watch next. On your own, that means finding something good across all your streaming services at once, instead of scrolling each app in turn. With friends, family, partners or housemates, it also means agreeing on it. Swipe-to-match apps already exist for that, but nearly all of them are native apps that everyone has to download and sign up for. Cue is web-first, with no install and no account: open it and start browsing, or send a link to whoever you're watching with and you're voting in the browser within seconds.

## Approach

Every feature had to answer one of four questions: what's worth watching, can we watch it, will it suit tonight, and can we agree on it. That gave me Browse filtered to your services, where to watch in your country, trailers, a mood-based “Pick for me”, lists you can share and compare, and rooms where everyone swipes yes or no and only matches are shown. Anything that didn't help someone decide waited.

I rebuilt it in Next.js 16 with Server Components, so TMDb is only ever called from the server and pages arrive already rendered. Your services and country live in cookies rather than localStorage, so the server can filter a page before it's sent, with no flash of everything first. Each kind of data is cached for as long as it stays true, and the personal parts stream in behind their own skeletons.

I chose guests over accounts, because a sign-up screen would get in the way of opening Cue and finding something straight away, and of a friend joining from a link. The real needs behind accounts were lists that survive Safari clearing storage and the same lists on phone and laptop, so lists are saved to Postgres against an anonymous guest id, and a one-time link or QR code joins another device. Rooms poll every few seconds instead of using websockets: a group on a sofa needs updates in seconds, not milliseconds, and polling needs no extra service.

## Outcome

Cue is a fast, public app you can open from a link and use straight away, on your own or with a group. Moving data, caching and secrets to the server removed most of the client code, and deciding the app's purpose first made it easy to say no to features. Saying no to accounts led to better engineering than adding them would have. Next, I'm running rooms with real groups to measure how long it takes to reach a first match.
