import { createFileRoute } from "@tanstack/react-router";

import { MenuPage } from "@/components/pages/MenuPage";
import { getContent } from "@/data/content";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/en/menu")({
  head: () => ({ meta: pageMeta(getContent("en").menuContent.meta, "summary") }),
  component: MenuPage,
});
