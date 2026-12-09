"use client";

import { cv } from "@/content/cv";
import { site } from "@/config/site";
import { useSharePage } from "@/hooks/use-share-page";

const statusMessages = {
  idle: "",
  copied: cv.linkCopied,
  failed: cv.shareFailed,
};

export function CvActions() {
  const { status, share } = useSharePage({ title: cv.shareTitle, text: cv.shareText });

  return (
    <div className="cv-actions flex flex-wrap items-center gap-3 print:hidden">
      <div role="group" aria-label={cv.actionsLabel} className="flex flex-wrap gap-3">
        <a
          href={site.cvHref}
          download
          className="inline-flex items-center gap-2.5 rounded-full bg-ink-900 py-3.5 pr-5 pl-6 heading-3xs text-paper-100 uppercase hover:bg-ember-600 focus-visible:bg-ember-600"
        >
          {cv.downloadPdf}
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
        <button
          type="button"
          onClick={share}
          className="inline-flex items-center gap-2.5 rounded-full border border-ink-900 py-3.5 pr-5 pl-6 heading-3xs uppercase hover:border-ember-600 hover:text-ember-600 focus-visible:border-ember-600 focus-visible:text-ember-600"
        >
          {cv.share}
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            className="size-4"
          >
            <path d="M8 10V2M4.5 5.5L8 2l3.5 3.5M3 9v5h10V9" />
          </svg>
        </button>
      </div>
      <p role="status" className="copy-meta text-taupe-500">
        {statusMessages[status]}
      </p>
    </div>
  );
}
