import { createFileRoute } from "@tanstack/react-router";

import { ReserverenPage, staticData } from "@/components/pages/ReserverenPage";
import { getContent } from "@/data/content";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/reserveren")({
  head: () => ({ meta: pageMeta(getContent("nl").reserverenContent.meta, "summary") }),
  staticData,
  component: ReserverenPage,
});
