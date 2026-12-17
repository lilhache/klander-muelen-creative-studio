import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/pages/HomePage";
import { getContent } from "@/data/content";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/en/")({
  head: () => ({ meta: pageMeta(getContent("en").homeContent.meta, "summary_large_image") }),
  component: HomePage,
});
