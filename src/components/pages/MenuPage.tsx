
import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";


export function MenuPage() {
  return (
    <div id="top" className="min-h-screen bg-heritage-paper font-body text-heritage-ink">
      <SiteHeader />
      <MenuExplorer />
      <SiteFooter />
    </div>
  );
}
