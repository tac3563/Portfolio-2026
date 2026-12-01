import "server-only";
import { marked } from "marked";

/** Markdown to HTML. Only for content written in this repo: the output isn't sanitised. */
export function renderMarkdown(markdown: string): string {
  return marked.parse(markdown.trim(), { async: false });
}
