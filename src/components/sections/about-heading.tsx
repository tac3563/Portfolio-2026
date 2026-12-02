"use client";

import { useRef } from "react";
import { about } from "@/content/about";
import { SplitHeading, splitHeadingLetter } from "@/components/shared/split-heading";
import { useHeadingReveal } from "@/hooks/use-heading-reveal";
import { usePointerWeight } from "@/hooks/use-pointer-weight";

export function AboutHeading() {
  const root = useRef<HTMLDivElement>(null);
  usePointerWeight(root, splitHeadingLetter);
  useHeadingReveal(root, ".sections-about-heading__reveal");

  return (
    <div ref={root} className="sections-about-heading grid gap-8 md:grid-cols-12 md:items-end">
      <div className="flex flex-col gap-6 md:col-span-6 lg:col-span-7">
        <p className="sections-about-heading__reveal copy-label text-ember-500">{about.label}</p>
        <SplitHeading id="about-heading" text={about.heading} className="gap-x-3 md:gap-x-5" />
      </div>
      <p className="sections-about-heading__reveal max-w-intro copy-md text-pretty text-taupe-300 md:col-span-6 lg:col-span-5 lg:col-start-8">
        {about.intro}
      </p>
    </div>
  );
}
