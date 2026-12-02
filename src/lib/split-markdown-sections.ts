/** Splits Markdown on its `## ` headings, keyed by the lowercased heading: `## Brief` → `brief`. */
export function splitMarkdownSections(markdown: string): Record<string, string> {
  const sections: Record<string, string> = {};
  const parts = markdown.split(/^## +(.+)$/m);

  for (let index = 1; index < parts.length; index += 2) {
    sections[parts[index].trim().toLowerCase()] = parts[index + 1].trim();
  }

  return sections;
}
