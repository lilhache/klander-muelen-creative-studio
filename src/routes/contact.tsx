import { createFileRoute } from "@tanstack/react-router";

import { ContactPage, staticData } from "@/components/pages/ContactPage";
import { getContent } from "@/data/content";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: pageMeta(getContent("nl").contactContent.meta, "summary_large_image") }),
  staticData,
  component: ContactPage,
});
