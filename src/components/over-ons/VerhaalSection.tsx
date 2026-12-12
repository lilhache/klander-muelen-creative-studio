import { SectionHeading } from "@/components/site/SectionHeading";
import { useReveal } from "@/hooks/useReveal";
import { overOnsImages } from "@/data/images";
import { overOnsContent } from "@/data/over-ons";

import { Photo } from "./Photo";

export function VerhaalSection() {
  const { story } = overOnsContent;
  const reveal = useReveal<HTMLDivElement>();
  return (
    <section id="verhaal" className="bg-heritage-paper px-5 py-20 md:px-8 md:py-28">
      <div ref={reveal} className="mx-auto grid max-w-[1240px] items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="mx-auto max-w-xl text-center">
          <SectionHeading eyebrow={story.secondary} title={story.primary} />
          <p className="mt-8 text-lg leading-8 text-heritage-ink">{story.text}</p>
          <a href="#eigenaren" className="heritage-btn-secondary mt-8">{story.linkLabel}</a>
        </div>
        <div className="border border-heritage-gold p-2">
          <Photo image={overOnsImages.story} alt={story.imageAlt} sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
      </div>
    </section>
  );
}
