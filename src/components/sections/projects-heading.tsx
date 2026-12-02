"use client";

import { useRef } from "react";
import { projects } from "@/content/projects";
import { SplitHeading, splitHeadingLetter } from "@/components/shared/split-heading";
import { useHeadingReveal } from "@/hooks/use-heading-reveal";
import { usePointerWeight } from "@/hooks/use-pointer-weight";

export function ProjectsHeading() {
  const root = useRef<HTMLDivElement>(null);
  usePointerWeight(root, splitHeadingLetter);
  useHeadingReveal(root, ".sections-projects-heading__reveal");

  return (
    <div ref={root} className="sections-projects-heading grid gap-8 md:grid-cols-12 md:items-end">
      <div className="flex flex-col gap-6 md:col-span-6 lg:col-span-7">
        <p className="sections-projects-heading__reveal copy-label text-ember-600">
          {projects.label}
        </p>
        <SplitHeading id="projects-heading" text={projects.heading} className="gap-x-3" />
      </div>
      <p className="sections-projects-heading__reveal max-w-intro copy-md text-pretty text-taupe-500 md:col-span-6 lg:col-span-5 lg:col-start-8">
        {projects.intro}
      </p>
    </div>
  );
}
