import { useState } from "react";

export type ShareStatus = "idle" | "copied" | "failed";

type SharePageOptions = {
  title: string;
  text: string;
};

/** Opens the device's share sheet for the current page, or copies its address where there isn't one. */
export function useSharePage({ title, text }: SharePageOptions) {
  const [status, setStatus] = useState<ShareStatus>("idle");

  async function share() {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        setStatus("idle");
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setStatus("failed");
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return { status, share };
}
