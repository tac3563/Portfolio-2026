import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import { renderMarkdown } from "@/lib/render-markdown";

/** The about section's bio from src/content/about.md, as HTML. */
export async function loadAboutBio(): Promise<string> {
  "use cache";
  cacheLife("max");

  return renderMarkdown(await readFile(path.join(process.cwd(), "src/content/about.md"), "utf8"));
}
