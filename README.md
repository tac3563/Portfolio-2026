# Tom Cox — portfolio

**Live: [tomcoxdev.co.uk](https://tomcoxdev.co.uk)**

My portfolio: a single-page site with case studies for each project and a CV page that the PDF is printed from. Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, GSAP with ScrollTrigger and Lenis. Hosted on Vercel, with the domain on Cloudflare.

## Highlights

- **Fast:** Lighthouse 98–100 on mobile and desktop. Pages are prerendered, case study videos serve 1440p AV1/HEVC only from `lg` up with a 720p H.264 fallback, and the page transition waits for the next page's poster to decode.
- **Accessible:** reduced-motion versions of every animation, pause controls on autoplaying video, visible focus states, and headings that read correctly when split into letters for animation.
- **Content as data:** case studies are Markdown with frontmatter validated by Zod, and interface text lives in `src/content/`, typed and kept out of components.
- **Contact form:** a Server Function that sends through Resend, protected by Vercel BotID.
- **CV:** `/cv` is the source of truth. `npm run cv:pdf` prints it to `public/tom-cox-cv.pdf` with headless Chrome, so the two never drift.
- **Security headers:** a Content Security Policy without nonces (so Cache Components keep working), plus `nosniff`, `frame-ancestors 'none'` and a Permissions Policy.

## Scripts

| Command                | Purpose                                     |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Dev server on :3000                         |
| `npm run build`        | Production build                            |
| `npm run start`        | Serve the production build                  |
| `npm run typecheck`    | `tsc --noEmit`                              |
| `npm run lint`         | ESLint                                      |
| `npm run format:check` | Prettier (sorts Tailwind classes)           |
| `npm run cv:pdf`       | Print `/cv` to the PDF (set `CV_URL` first) |

Every pull request into `staging` or `main` runs typecheck, lint, format check and a production build in GitHub Actions.

## Structure

| Folder                       | Holds                                                                |
| ---------------------------- | -------------------------------------------------------------------- |
| `src/app/`                   | Routes (home, `/projects/[slug]`, `/cv`), root layout, `globals.css` |
| `src/components/layout/`     | Header, footer, smooth scroll and page transitions                   |
| `src/components/sections/`   | Home page sections                                                   |
| `src/components/case-study/` | Case study page parts                                                |
| `src/components/cv/`         | The CV sheet and its actions                                         |
| `src/actions/`               | Server Functions, e.g. the contact form                              |
| `src/hooks/`                 | One custom hook per file, mostly GSAP animations                     |
| `src/lib/`                   | Helpers: content loaders, validation, media queries                  |
| `src/content/`               | Interface text (`*.ts`) and writing (`*.md`)                         |
| `src/config/`                | Site config: name, nav, socials                                      |

## Environment

| Variable             | Purpose                               |
| -------------------- | ------------------------------------- |
| `RESEND_API_KEY`     | Sends contact form emails             |
| `CONTACT_TO_EMAIL`   | Where contact form emails go          |
| `CONTACT_FROM_EMAIL` | Optional sender, defaults to Resend's |

## Workflow

Branch from `main` as `feature/<name>`, open a pull request into `staging` (deployed to staging.tomcoxdev.co.uk), then release `staging` to `main`.
