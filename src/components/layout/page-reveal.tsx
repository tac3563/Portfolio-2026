"use client";

import { useEffect } from "react";
import { revealPage } from "@/lib/page-transition";
import { waitForPriorityImages } from "@/lib/wait-for-priority-images";

// Rendered inside each page's content, so the transition only lifts once that content and its poster are ready
export function PageReveal() {
  useEffect(() => {
    let isMounted = true;

    waitForPriorityImages().then(() => {
      if (isMounted) revealPage();
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return null;
}
