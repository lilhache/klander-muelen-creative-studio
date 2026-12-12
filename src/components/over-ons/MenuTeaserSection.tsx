import { Link } from "@tanstack/react-router";

import { SectionHeading } from "@/components/site/SectionHeading";
import { navigation } from "@/data/navigation";
import { useReveal } from "@/hooks/useReveal";
import { overOnsImages } from "@/data/images";
import { overOnsContent } from "@/data/over-ons";

import { Photo } from "./Photo";

export function MenuTeaserSection() {
  const { menu } = overOnsContent;
  const reveal = useReveal<HTMLDivElement>();
  return (
    <section id="menu" className="bg-heritage-paper px-5 py-20 md:px-8 md:py-28">
      <div ref={reveal} className="mx-auto grid max-w-[1240px] items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="border border-heritage-gold p-2 max-md:order-2">
          <Photo image={overOnsImages.menu} alt={menu.imageAlt} sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
        <div className="mx-auto max-w-xl text-center">
          <SectionHeading eyebrow={menu.secondary} title={menu.primary} />
          <p className="mt-8 text-lg leading-8 text-heritage-ink">{menu.text}</p>
          <Link to={navigation.menu.to} className="heritage-btn-primary mt-8">{menu.linkLabel}</Link>
        </div>
      </div>
    </section>
  );
}
