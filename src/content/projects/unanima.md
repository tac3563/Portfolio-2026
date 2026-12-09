---
status: published
title: Unanima
order: 1
summary: A bold, motion-led WordPress site for a charity that champions learning disabled and autistic artists.
client: Unanima
role: Developer
year: "2026"
highlights:
  - "Custom WordPress theme built from Framework's designs, recognised with a CSS Design Awards Special Kudos"
  - "Flexible content blocks, so the charity's small team builds its own pages without a developer"
  - "GSAP and Lenis motion built around the content, so it holds up however each block is filled in"
tags:
  - WordPress
  - GSAP
  - Tailwind CSS
award: CSSDA Special Kudos
video:
  mp4: /projects/unanima/scroll.mp4
  large:
    webm: /projects/unanima/scroll-1440.webm
    mp4: /projects/unanima/scroll-1440.mp4
  poster: /projects/unanima/poster.webp
shareImage: /projects/unanima/share.jpg
links:
  - label: Visit site
    href: https://www.unanima.uk/
  - label: View award
    href: https://www.cssdesignawards.com/sites/unanima/50324/
stack:
  - name: WordPress
    reason: The charity's team already knew it, and a custom theme with flexible content blocks lets them run the site without paying for developer time.
  - name: GSAP
    reason: ScrollTrigger runs the scroll-linked reveals and the values wall, with precise control over timing, easing and cleanup.
  - name: Lenis
    reason: Smooth scrolling that stays in sync with ScrollTrigger, so the parallax and pinned moments feel deliberate rather than jumpy.
  - name: Tailwind CSS
    reason: Kept a heavily art-directed design consistent across dozens of blocks, and purges down to a small stylesheet.
  - name: Contact Form 7 & Turnstile
    reason: Enquiry and booking forms the team can edit themselves, protected from spam by Cloudflare Turnstile instead of a CAPTCHA puzzle.
challenges:
  - title: Building a heavily art-directed design faithfully
    body: Framework's designs were bold and precise, with oversized type, layered imagery and motion on almost every section. The job was to match them closely at every screen size while keeping each block flexible enough for the team to reuse anywhere on the site.
  - title: Heavy media on a charity budget
    body: The site leans on video and large photos of performances. Lazy-loading, responsive images and compressed hero video keep it fast without the client paying for a premium media host.
  - title: Handing over to a non-technical team
    body: Every animated section had to keep working however the team fills it in, whatever the copy length or number of cards, so the animations are built from the content rather than hard-coded to it.
---

## Brief

Unanima is a registered charity and Arts Council England National Portfolio Organisation based in the East Midlands. Since 2006 it has developed learning disabled and autistic artists, toured devised theatre, run the OneFest fringe festival and campaigned through OneConversation, all under one belief: culture can't thrive until everyone can create it.

Its old site didn't match that energy. The brief was a site as loud and unapologetic as the work, with the tagline “Designed to Disrupt”. As a non-profit, Unanima needed a site its small team could keep up to date without a developer.

## Approach

I built a custom WordPress theme from Framework's designs. Each section is a flexible content block, so the team can put together pages for programmes, events and campaigns from the same pieces the homepage uses.

The motion carries the personality: a full-bleed hero video, a glitching logo lock-up, staggered card reveals and a scroll-driven wall of the charity's values with parallax photos of their artists. Lenis smooths the scroll so those moments land.

## Outcome

The site earned a CSS Design Awards Special Kudos in October 2026, with judges scoring it 7.63 across UI, UX and innovation, and it gives Unanima a home online that matches the confidence of its work. What I learned: on a design this bold, accessibility has to be part of the design conversation from the start, because by the build most of those decisions are already made. It's where I now start on my own projects, like Cue. I also learned that a CMS built around the client's team matters as much as the design.
