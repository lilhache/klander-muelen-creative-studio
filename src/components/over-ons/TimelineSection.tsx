import { SectionHeading } from "@/components/site/SectionHeading";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";
import type { Content } from "@/data/content";
import { useContent } from "@/hooks/useContent";

type Milestone = Content["overOnsContent"]["timeline"]["items"][number];

function TimelineItem({ item, index, pendingLabel }: { item: Milestone; index: number; pendingLabel: string }) {
  const reveal = useReveal<HTMLLIElement>();
  const left = index % 2 === 0;
  return (
    <li ref={reveal} className="relative pb-12 pl-10 last:pb-0 md:pl-0">
      <span aria-hidden="true" className="absolute left-[7px] top-2 size-[13px] -translate-x-1/2 rotate-45 border border-heritage-gold bg-heritage-paper md:left-1/2" />
      <div className={cn("md:w-1/2", left ? "md:pr-14 md:text-right" : "md:ml-auto md:pl-14")}>
        <p className="font-display text-[2rem] font-semibold leading-none text-heritage-gold-ink">{item.year}</p>
        <h3 className="heritage-eyebrow mt-3 text-heritage-ink">{item.title}</h3>
        <p className="mt-3 text-lg leading-8 text-heritage-ink">{item.text}</p>
        {item.confirmed ? null : (
          <p data-pending className="mt-3 inline-block border border-heritage-gold-ink px-2 py-1 text-xs font-semibold tracking-[0.12em] text-heritage-gold-ink">{pendingLabel}</p>
        )}
      </div>
    </li>
  );
}

export function TimelineSection() {
  const { overOnsContent } = useContent();
  const { timeline } = overOnsContent;
  return (
    <section id="geschiedenis" className="bg-heritage-paper px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1040px]">
        <SectionHeading eyebrow={timeline.secondary} title={timeline.primary} />
        <ol className="relative mt-16">
          <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-2 w-px bg-heritage-gold/70 md:left-1/2" />
          {timeline.items.map((item, index) => (
            <TimelineItem key={item.year} item={item} index={index} pendingLabel={timeline.pendingLabel} />
          ))}
        </ol>
      </div>
    </section>
  );
}
