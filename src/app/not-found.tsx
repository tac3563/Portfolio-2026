import type { Metadata } from "next";
import NextLink from "next/link";
import { site } from "@/config/site";
import { PageReveal } from "@/components/layout/page-reveal";
import { notFoundPage } from "@/content/not-found";

export const metadata: Metadata = {
  title: `${notFoundPage.title} | ${site.name}`,
};

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="app-not-found outline-none">
      <section
        aria-labelledby="not-found-heading"
        className="flex min-h-svh container-page flex-col items-start justify-end gap-8 pt-28 pb-16 md:pb-24"
      >
        <p className="copy-label text-ember-600">{notFoundPage.label}</p>
        <h1 id="not-found-heading" className="optical-trim heading-2xl text-balance uppercase">
          {notFoundPage.heading}
        </h1>
        <p className="max-w-summary copy-lg text-pretty text-muted">{notFoundPage.body}</p>
        <NextLink
          href="/"
          className="inline-flex items-center gap-2.5 rounded-full bg-ink-900 py-3.5 pr-5 pl-6 heading-3xs text-paper-100 uppercase hover:bg-ember-600 focus-visible:bg-ember-600"
        >
          {notFoundPage.homeLink}
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            className="size-4"
          >
            <path d="M3 8h10M8.5 3.5L13 8l-4.5 4.5" />
          </svg>
        </NextLink>
      </section>
      <PageReveal />
    </main>
  );
}
