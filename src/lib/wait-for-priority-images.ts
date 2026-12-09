/** Resolves once the page's high-priority images, such as a case study's poster, are decoded or have failed. */
export async function waitForPriorityImages(): Promise<void> {
  const images = document.querySelectorAll<HTMLImageElement>('main img[fetchpriority="high"]');

  await Promise.all([...images].map((image) => image.decode().catch(() => undefined)));
}
