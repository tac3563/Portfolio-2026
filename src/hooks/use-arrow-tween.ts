import { useRef, type RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { matchesMedia, reducedMotionQuery } from "@/lib/media";

gsap.registerPlugin(useGSAP);

/** Returns a function that eases an icon to new values, cancelling the previous move first. */
export function useArrowTween(
  arrow: RefObject<SVGSVGElement | null>,
): (vars: gsap.TweenVars) => void {
  const tween = useRef<gsap.core.Tween>(null);

  useGSAP(() => () => tween.current?.kill());

  return (vars) => {
    tween.current?.kill();
    tween.current = gsap.to(arrow.current, {
      duration: matchesMedia(reducedMotionQuery) ? 0 : 0.4,
      ease: "power3.out",
      ...vars,
    });
  };
}
