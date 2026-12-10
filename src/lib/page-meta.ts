/** Head tags for a page, built from the title and description in its src/data file. */
export function pageMeta(meta: { title: string; description: string }, card: "summary" | "summary_large_image") {
  return [
    { title: meta.title },
    { name: "description", content: meta.description },
    { property: "og:title", content: meta.title },
    { property: "og:description", content: meta.description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: card },
  ];
}
