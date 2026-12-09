"use client";

import { useRef } from "react";
import type { BackLink } from "@/types/content";
import { useArrowTween } from "@/hooks/use-arrow-tween";
import { TransitionLink } from "@/components/layout/transition-link";
import { useTextRoll } from "@/hooks/use-text-roll";

type CaseStudyBackLinkProps = {
  link: BackLink;
};

export function CaseStudyBackLink({ link }: CaseStudyBackLinkProps) {
  const root = useRef<HTMLAnchorElement>(null);
  const arrow = useRef<SVGSVGElement>(null);
  const moveArrow = useArrowTween(arrow);
  useTextRoll(root, ".case-study-back-link__label");

  return (
    <TransitionLink
      ref={root}
      href={link.href}
      label={link.destination}
      onPointerEnter={() => moveArrow({ x: -4 })}
      onPointerLeave={() => moveArrow({ x: 0 })}
      onFocus={() => moveArrow({ x: -4 })}
      onBlur={() => moveArrow({ x: 0 })}
      className="case-study-back-link flex items-center gap-2"
    >
      <svg
        ref={arrow}
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="size-4 shrink-0 text-ember-600"
      >
        <path d="M13 8H3M7.5 3.5L3 8l4.5 4.5" />
      </svg>
      <span className="block overflow-hidden">
        <span className="case-study-back-link__label block text-roll">{link.text}</span>
      </span>
    </TransitionLink>
  );
}
