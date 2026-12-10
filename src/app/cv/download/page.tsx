import type { Metadata } from "next";
import { site } from "@/config/site";
import { cv } from "@/content/cv";
import { CaseStudyHeader } from "@/components/case-study/header";
import { CvDownloadLink } from "@/components/cv/download-link";
import { PageReveal } from "@/components/layout/page-reveal";

export const metadata: Metadata = {
  title: `${cv.download.metaTitle} | ${site.name}`,
  robots: { index: false, follow: false },
};

export default function CvDownloadPage() {
  return (
    <>
      <CaseStudyHeader backLink={cv.download.backLink} />
      <main id="main" tabIndex={-1} className="app-cv-download outline-none">
        <section
          aria-labelledby="cv-download-heading"
          className="flex container-page flex-col items-start gap-8 pt-16 pb-24 md:pt-32 md:pb-40"
        >
          <p className="copy-label text-ember-600">{cv.download.label}</p>
          <h1 id="cv-download-heading" className="optical-trim heading-2xl text-balance uppercase">
            {cv.download.heading}
          </h1>
          <p className="max-w-summary copy-lg text-pretty text-muted">{cv.download.body}</p>
          <CvDownloadLink />
        </section>
        <PageReveal />
      </main>
    </>
  );
}
