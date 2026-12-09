import { preload } from "react-dom";
import { getImageProps } from "next/image";

// Shared with the case study hero, so the preload and the hero's <img> choose the same file from the srcset
export const caseStudyPosterSizes = "100vw";

/** Starts downloading a case study's poster while the page transition covers the screen. */
export function preloadCaseStudyPoster(poster: string): void {
  const { props } = getImageProps({
    src: poster,
    alt: "",
    fill: true,
    sizes: caseStudyPosterSizes,
  });

  preload(props.src, {
    as: "image",
    imageSrcSet: props.srcSet,
    imageSizes: props.sizes,
    fetchPriority: "high",
  });
}
