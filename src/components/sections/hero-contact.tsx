"use client";

import { useRef } from "react";
import { hero } from "@/content/hero";
import { useArrowTween } from "@/hooks/use-arrow-tween";
import { useMagnetic } from "@/hooks/use-magnetic";

export function HeroContact() {
  const root = useRef<HTMLAnchorElement>(null);
  const arrow = useRef<SVGSVGElement>(null);
  const moveArrow = useArrowTween(arrow);
  useMagnetic(root);

  return (
    <a
      ref={root}
      href={hero.contact.href}
      onPointerEnter={() => moveArrow({ rotate: 45 })}
      onPointerLeave={() => moveArrow({ rotate: 0 })}
      onFocus={() => moveArrow({ rotate: 45 })}
      onBlur={() => moveArrow({ rotate: 0 })}
      className="sections-hero-contact inline-flex items-center gap-2.5 rounded-full bg-ink-900 py-3.5 pr-5 pl-6 heading-3xs text-paper-100 uppercase hover:bg-ember-600 focus-visible:bg-ember-600"
    >
      {hero.contact.label}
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
    </a>
  );
}
