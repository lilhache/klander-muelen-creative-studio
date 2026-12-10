import { createFileRoute } from "@tanstack/react-router";

import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { menuContent } from "@/data/menu";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/menu")({
  head: () => ({ meta: pageMeta(menuContent.meta, "summary") }),
  component: Menu,
});

function Menu() {
  return (
    <div id="top" className="min-h-screen bg-heritage-paper font-body text-heritage-ink">
      <SiteHeader />
      <MenuExplorer />
      <SiteFooter />
    </div>
  );
}
