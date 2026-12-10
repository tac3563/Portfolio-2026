"use client";

import { useEffect, useRef } from "react";
import { cv } from "@/content/cv";
import { site } from "@/config/site";

// Starts the download once the page has loaded, so Web Analytics counts the visit as a page view
export function CvDownloadLink() {
  const link = useRef<HTMLAnchorElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    link.current?.click();
  }, []);

  return (
    <a
      ref={link}
      href={site.cvHref}
      download
      className="cv-download-link inline-flex items-center gap-2.5 rounded-full bg-ink-900 py-3.5 pr-5 pl-6 heading-3xs text-paper-100 uppercase hover:bg-ember-600 focus-visible:bg-ember-600"
    >
      {cv.download.fallbackLink}
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="size-4"
      >
        <path d="M8 2v9M3.5 6.5L8 11l4.5-4.5M3 14h10" />
      </svg>
    </a>
  );
}
