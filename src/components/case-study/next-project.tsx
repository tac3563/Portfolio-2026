"use client";

import { useRef } from "react";
import { TransitionLink } from "@/components/layout/transition-link";
import { caseStudy } from "@/content/projects";
import { useArrowTween } from "@/hooks/use-arrow-tween";
import { preloadCaseStudyPoster } from "@/lib/preload-case-study-poster";
import type { ProjectSummary } from "@/types/content";

type CaseStudyNextProjectProps = {
  project: ProjectSummary;
};

export function CaseStudyNextProject({ project }: CaseStudyNextProjectProps) {
  const arrow = useRef<SVGSVGElement>(null);
  // xPercent keeps the nudge proportional to the 1em arrow (25% ≈ the back link's 4px on 16px)
  const moveArrow = useArrowTween(arrow);

  return (
    <nav aria-label={caseStudy.nextProject} className="case-study-next-project bg-paper-100">
      <TransitionLink
        href={`/projects/${project.slug}`}
        label={project.title}
        onTransitionStart={() => project.video && preloadCaseStudyPoster(project.video.poster)}
        onPointerEnter={() => moveArrow({ xPercent: 25 })}
        onPointerLeave={() => moveArrow({ xPercent: 0 })}
        onFocus={() => moveArrow({ xPercent: 25 })}
        onBlur={() => moveArrow({ xPercent: 0 })}
        className="group flex container-page flex-col gap-4 py-24 text-ink-900 md:py-32"
      >
        <span className="copy-label text-ember-600">{caseStudy.nextProject}</span>
        <span className="optical-trim flex items-end justify-between gap-6 heading-2xl uppercase">
          {project.title}
          <svg
            ref={arrow}
            aria-hidden="true"
            viewBox="0 0 16 16"
            width="1em"
            height="1em"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            className="shrink-0 text-ember-600"
          >
            <path d="M3 8h10M8.5 3.5L13 8l-4.5 4.5" />
          </svg>
        </span>
      </TransitionLink>
    </nav>
  );
}
