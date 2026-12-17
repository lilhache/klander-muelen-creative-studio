import { createFileRoute } from "@tanstack/react-router";

import { OverOnsPage } from "@/components/pages/OverOnsPage";
import { getContent } from "@/data/content";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/over-ons")({
  head: () => ({ meta: pageMeta(getContent("nl").overOnsContent.meta, "summary_large_image") }),
  component: OverOnsPage,
});
