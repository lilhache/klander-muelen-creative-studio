import { SectionHeading } from "@/components/site/SectionHeading";
import { useReveal } from "@/hooks/useReveal";
import { overOnsImages } from "@/data/images";
import { overOnsContent } from "@/data/over-ons";

import { Photo } from "./Photo";

export function EigenarenSection() {
  const { owners } = overOnsContent;
  const reveal = useReveal<HTMLDivElement>();
  return (
    <section id="eigenaren" className="scroll-mt-[73px] bg-heritage-ink px-5 py-20 text-heritage-paper md:px-8 md:py-28">
      <div ref={reveal} className="mx-auto grid max-w-[1240px] items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="border border-heritage-gold p-2">
          <Photo image={overOnsImages.owners} alt={owners.imageAlt} sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
        <div className="mx-auto max-w-xl text-center">
          <SectionHeading tone="dark" eyebrow={owners.secondary} title={owners.primary} />
          <p className="mt-8 text-lg leading-8 text-heritage-paper">{owners.text}</p>
        </div>
      </div>
    </section>
  );
}
