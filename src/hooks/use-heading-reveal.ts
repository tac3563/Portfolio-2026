import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { splitHeadingLetter } from "@/components/shared/split-heading";
import { fullMotionQuery, reducedMotionQuery } from "@/lib/media";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Rolls a SplitHeading's letters up into view, then fades in any elements matching `revealSelector`. */
export function useHeadingReveal(
  root: RefObject<HTMLElement | null>,
  revealSelector?: string,
): void {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add({ fullMotion: fullMotionQuery, reduceMotion: reducedMotionQuery }, (context) => {
        const { reduceMotion } = context.conditions as { reduceMotion: boolean };
        const scrollTrigger = { trigger: root.current, start: "top 85%", once: true };
        const targets = revealSelector ? [splitHeadingLetter, revealSelector] : splitHeadingLetter;

        if (reduceMotion) {
          gsap.from(targets, { autoAlpha: 0, duration: 0.4, scrollTrigger });
          return;
        }

        const timeline = gsap
          .timeline({ scrollTrigger, defaults: { ease: "expo.out" } })
          .from(splitHeadingLetter, { yPercent: 110, duration: 1.2, stagger: 0.05 });

        if (revealSelector) {
          timeline.from(revealSelector, { y: 24, autoAlpha: 0, duration: 1.2, stagger: 0.1 }, 0.3);
        }
      });
    },
    { scope: root },
  );
}
