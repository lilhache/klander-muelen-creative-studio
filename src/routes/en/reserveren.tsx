import { createFileRoute } from "@tanstack/react-router";

import { ReserverenPage, staticData } from "@/components/pages/ReserverenPage";
import { getContent } from "@/data/content";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/en/reserveren")({
  head: () => ({ meta: pageMeta(getContent("en").reserverenContent.meta, "summary") }),
  staticData,
  component: ReserverenPage,
});
