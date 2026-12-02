import { useEffect, useRef, useState, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { fullMotionQuery } from "@/lib/media";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type VideoPlayback = {
  isPlaying: boolean;
  togglePlayback: () => void;
};

export function useVideoPlayback(video: RefObject<HTMLVideoElement | null>): VideoPlayback {
  const [isPlaying, setIsPlaying] = useState(false);
  const isPausedByViewer = useRef(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    element.addEventListener("play", handlePlay);
    element.addEventListener("pause", handlePause);
    return () => {
      element.removeEventListener("play", handlePlay);
      element.removeEventListener("pause", handlePause);
    };
  }, [video]);

  useGSAP(() => {
    const element = video.current;
    if (!element) return;

    const mm = gsap.matchMedia();

    mm.add(fullMotionQuery, () => {
      const trigger = ScrollTrigger.create({
        trigger: element,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          if (!self.isActive) {
            element.pause();
            return;
          }

          if (!isPausedByViewer.current) element.play().catch(() => undefined);
        },
      });

      return () => {
        trigger.kill();
        element.pause();
      };
    });
  });

  const togglePlayback = () => {
    const element = video.current;
    if (!element) return;

    if (element.paused) {
      isPausedByViewer.current = false;
      element.play().catch(() => undefined);
      return;
    }

    isPausedByViewer.current = true;
    element.pause();
  };

  return { isPlaying, togglePlayback };
}
