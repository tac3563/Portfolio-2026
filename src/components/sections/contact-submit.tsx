"use client";

import { useRef, type MouseEvent } from "react";
import { useFormStatus } from "react-dom";
import { contact } from "@/content/contact";
import { useArrowTween } from "@/hooks/use-arrow-tween";
import { useMagnetic } from "@/hooks/use-magnetic";

export function ContactSubmit() {
  const { pending } = useFormStatus();
  const root = useRef<HTMLButtonElement>(null);
  const arrow = useRef<SVGSVGElement>(null);
  const moveArrow = useArrowTween(arrow);
  useMagnetic(root);

  // aria-disabled rather than disabled, so keyboard focus stays on the button while sending
  const preventResubmit = (event: MouseEvent<HTMLButtonElement>) => {
    if (pending) event.preventDefault();
  };

  return (
    <button
      ref={root}
      type="submit"
      aria-disabled={pending}
      onClick={preventResubmit}
      onPointerEnter={() => moveArrow({ rotate: 45 })}
      onPointerLeave={() => moveArrow({ rotate: 0 })}
      onFocus={() => moveArrow({ rotate: 45 })}
      onBlur={() => moveArrow({ rotate: 0 })}
      className="sections-contact-submit inline-flex shrink-0 items-center gap-2.5 self-start rounded-full bg-ink-900 py-3.5 pr-5 pl-6 heading-3xs text-paper-100 uppercase hover:bg-ember-600 focus-visible:bg-ember-600 aria-disabled:cursor-progress aria-disabled:bg-taupe-600"
    >
      {pending ? contact.sending : contact.submit}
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
    </button>
  );
}
