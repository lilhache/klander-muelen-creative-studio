import { createFileRoute } from "@tanstack/react-router";

import { OverOnsPage } from "@/components/pages/OverOnsPage";
import { getContent } from "@/data/content";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/en/over-ons")({
  head: () => ({ meta: pageMeta(getContent("en").overOnsContent.meta, "summary_large_image") }),
  component: OverOnsPage,
});
