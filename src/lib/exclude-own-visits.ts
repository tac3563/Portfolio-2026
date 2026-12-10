import type { BeforeSendEvent } from "@vercel/analytics/next";

const storageKey = "exclude-from-analytics";
const toggleParam = "analytics";

function rememberChoice(url: URL): void {
  const choice = url.searchParams.get(toggleParam);

  if (choice === "off") localStorage.setItem(storageKey, "true");
  if (choice === "on") localStorage.removeItem(storageKey);
}

// Visiting any page with ?analytics=off stops this browser being counted; ?analytics=on undoes it.
export function excludeOwnVisits(event: BeforeSendEvent): BeforeSendEvent | null {
  const url = new URL(event.url);

  try {
    rememberChoice(url);
    if (localStorage.getItem(storageKey) === "true") return null;
  } catch {
    // Storage can be blocked (e.g. some private modes), so count the visit as usual.
  }

  url.searchParams.delete(toggleParam);

  return { ...event, url: url.toString() };
}
