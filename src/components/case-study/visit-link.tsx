"use client";

import { useRef } from "react";
import { common } from "@/content/common";
import { useArrowTween } from "@/hooks/use-arrow-tween";
import { useMagnetic } from "@/hooks/use-magnetic";
import type { Link } from "@/types/site";

type CaseStudyVisitLinkProps = {
  link: Link;
};

export function CaseStudyVisitLink({ link }: CaseStudyVisitLinkProps) {
  const root = useRef<HTMLAnchorElement>(null);
  const arrow = useRef<SVGSVGElement>(null);
  const moveArrow = useArrowTween(arrow);
  useMagnetic(root);

  return (
    <a
      ref={root}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      onPointerEnter={() => moveArrow({ rotate: 45 })}
      onPointerLeave={() => moveArrow({ rotate: 0 })}
      onFocus={() => moveArrow({ rotate: 45 })}
      onBlur={() => moveArrow({ rotate: 0 })}
      className="case-study-visit-link inline-flex items-center gap-2.5 rounded-full bg-ink-900 py-3.5 pr-5 pl-6 heading-3xs text-paper-100 uppercase hover:bg-ember-600 focus-visible:bg-ember-600"
    >
      {link.label}
      <svg
        ref={arrow}
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="size-4"
      >
        <path d="M4 12L12 4M6 4h6v6" />
      </svg>
      <span className="sr-only"> {common.opensInNewTab}</span>
    </a>
  );
}
