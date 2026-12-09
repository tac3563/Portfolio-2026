import type { Metadata } from "next";
import { site } from "@/config/site";
import { cv } from "@/content/cv";
import { CaseStudyHeader } from "@/components/case-study/header";
import { CvActions } from "@/components/cv/actions";
import { CvSheet } from "@/components/cv/sheet";
import { Footer } from "@/components/layout/footer";
import { PageReveal } from "@/components/layout/page-reveal";

const title = `${cv.metaTitle} | ${site.name}`;

export const metadata: Metadata = {
  title,
  description: cv.metaDescription,
  alternates: { canonical: site.cvPageHref },
  openGraph: { type: "profile", url: site.cvPageHref, title, description: cv.metaDescription },
  twitter: { card: "summary_large_image", title, description: cv.metaDescription },
};

export default function CvPage() {
  return (
    <>
      <div className="print:hidden">
        <CaseStudyHeader backLink={cv.backLink} />
      </div>
      <main id="main" tabIndex={-1} className="app-cv outline-none">
        <div className="flex container-page flex-col gap-8 pt-8 pb-16 md:pt-12 md:pb-24 print:p-0">
          <CvActions />
          <CvSheet />
        </div>
        <PageReveal />
      </main>
      <div className="print:hidden">
        <Footer />
      </div>
    </>
  );
}
