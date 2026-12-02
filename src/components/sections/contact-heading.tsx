"use client";

import { useRef } from "react";
import { contact } from "@/content/contact";
import { SplitHeading, splitHeadingLetter } from "@/components/shared/split-heading";
import { useHeadingReveal } from "@/hooks/use-heading-reveal";
import { usePointerWeight } from "@/hooks/use-pointer-weight";

export function ContactHeading() {
  const root = useRef<HTMLDivElement>(null);
  usePointerWeight(root, splitHeadingLetter);
  useHeadingReveal(root, ".sections-contact-heading__reveal");

  return (
    <div ref={root} className="sections-contact-heading grid gap-8 md:grid-cols-12 md:items-end">
      <div className="flex flex-col gap-6 md:col-span-6 lg:col-span-7">
        <p className="sections-contact-heading__reveal copy-label text-ember-600">
          {contact.label}
        </p>
        <SplitHeading
          id="contact-heading"
          text={contact.heading}
          className="gap-x-3 md:gap-x-5 xl:gap-x-7.5"
        />
      </div>
      <p className="sections-contact-heading__reveal max-w-intro copy-md text-pretty text-taupe-500 md:col-span-6 lg:col-span-5 lg:col-start-8">
        {contact.intro}
      </p>
    </div>
  );
}
