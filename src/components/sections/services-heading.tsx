"use client";

import { useRef } from "react";
import { services } from "@/content/services";
import { SplitHeading, splitHeadingLetter } from "@/components/shared/split-heading";
import { useHeadingReveal } from "@/hooks/use-heading-reveal";
import { usePointerWeight } from "@/hooks/use-pointer-weight";

export function ServicesHeading() {
  const root = useRef<HTMLDivElement>(null);
  usePointerWeight(root, splitHeadingLetter);
  useHeadingReveal(root);

  return (
    <div ref={root} className="sections-services-heading">
      <SplitHeading
        id="services-heading"
        text={services.heading}
        className="gap-x-3 md:gap-x-5 xl:gap-x-7.5"
      />
    </div>
  );
}
