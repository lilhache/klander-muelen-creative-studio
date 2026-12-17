import { Link } from "@tanstack/react-router";

import { SectionHeading } from "@/components/site/SectionHeading";
import { useReveal } from "@/hooks/useReveal";

import { Photo } from "./Photo";
import { useContent } from "@/hooks/useContent";

export function MenuTeaserSection() {
  const { navigation, overOnsContent, overOnsImages } = useContent();
  const { menu } = overOnsContent;
  const reveal = useReveal<HTMLDivElement>();
  return (
    <section id="menu" className="bg-heritage-paper px-5 py-20 md:px-8 md:py-28">
      <div ref={reveal} className="mx-auto grid max-w-[1240px] items-center gap-12 md:grid-cols-2 md:gap-16">
        <Photo image={overOnsImages.menu} sizes="(min-width: 768px) 50vw, 100vw" className="max-md:order-2" />
        <div className="mx-auto max-w-xl text-center">
          <SectionHeading eyebrow={menu.secondary} title={menu.primary} />
          <p className="mt-8 text-lg leading-8 text-heritage-ink">{menu.text}</p>
          <Link to={navigation.menu.to} className="heritage-btn-primary mt-8">{menu.linkLabel}</Link>
        </div>
      </div>
    </section>
  );
}
