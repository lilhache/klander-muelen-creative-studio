import { Link } from "@tanstack/react-router";
import { ChevronsUp } from "lucide-react";
import type { ReactNode } from "react";

import { ADDRESS, PHONE_DISPLAY, PHONE_HREF } from "@/lib/contact-links";
import { PARTNER_HREF, SOCIAL_LINKS } from "@/lib/site-links";
import { useContent } from "@/hooks/useContent";

const linkClass =
  "inline-flex min-h-11 items-center text-heritage-paper underline decoration-heritage-gold/60 underline-offset-4 transition-colors hover:text-heritage-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heritage-gold";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <h2 className="border-b border-heritage-gold pb-3 font-display text-lg font-semibold uppercase tracking-[0.12em] text-heritage-gold">{title}</h2>
      <div className="mt-4 text-base leading-7">{children}</div>
    </div>
  );
}

export function SiteFooter() {
  const { siteContent, navigation } = useContent();
  return (
    <footer className="border-t border-heritage-gold bg-heritage-ink font-body text-heritage-paper">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 md:grid-cols-3 md:px-8">
        <Column title={siteContent.footer.followTitle}>
          <ul>
            <li>
              <a href={SOCIAL_LINKS.facebook} rel="noopener" target="_blank" className={linkClass}>{siteContent.social.facebook}</a>
            </li>
            <li>
              <a href={SOCIAL_LINKS.tripadvisor} rel="noopener" target="_blank" className={linkClass}>{siteContent.social.tripadvisor}</a>
            </li>
          </ul>
        </Column>
        <Column title={siteContent.footer.contactTitle}>
          <address className="not-italic">
            <span className="block">{ADDRESS.street}</span>
            <span className="block">{ADDRESS.postalCity}</span>
            <a href={PHONE_HREF} className={linkClass}>{PHONE_DISPLAY}</a>
          </address>
        </Column>
        <Column title={siteContent.footer.linksTitle}>
          <ul>
            <li>
              <Link to={navigation.overOns.to} className={linkClass}>{navigation.overOns.label}</Link>
            </li>
            <li>
              <a href={PARTNER_HREF} className={linkClass}>{siteContent.footer.partnerLabel}</a>
            </li>
          </ul>
        </Column>
      </div>
      <div className="border-t border-heritage-gold bg-heritage-contrast px-5 py-6 text-center text-sm text-heritage-muted-on-dark">
        <a
          href="#top"
          aria-label={siteContent.footer.backToTop}
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
          }}
          className="mx-auto mb-3 flex size-11 items-center justify-center text-heritage-gold transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heritage-gold motion-reduce:transition-none"
        >
          <ChevronsUp aria-hidden="true" className="size-5" />
        </a>
        <p>{siteContent.footer.copyright}</p>
      </div>
    </footer>
  );
}
