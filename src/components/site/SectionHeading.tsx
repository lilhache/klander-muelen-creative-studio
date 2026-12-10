import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** "light" on cream sections, "dark" on photos and charcoal sections. */
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  align?: "center" | "left";
  /** Draws the gold rule from its centre when the heading appears. */
  animateRule?: boolean;
  className?: string;
}

/** Small uppercase subtitle, serif title and a fine gold rule: the heading of every section. */
export function SectionHeading({ eyebrow, title, tone = "light", as: Title = "h2", align = "center", animateRule = false, className }: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" ? "text-center" : "text-left", className)}>
      <p className={cn("heritage-eyebrow", tone === "dark" ? "text-heritage-gold" : "text-heritage-gold-ink")}>{eyebrow}</p>
      <Title
        className={cn(
          "mt-3 font-display font-semibold text-balance",
          Title === "h1" ? "text-[clamp(2.75rem,7vw,5.5rem)]" : "text-[clamp(2.25rem,4.5vw,3.5rem)]",
          "leading-[1.08]",
          tone === "dark" ? "text-heritage-paper" : "text-heritage-ink",
        )}
      >
        {title}
      </Title>
      <span aria-hidden="true" className={cn("mt-6 block h-px bg-heritage-gold", animateRule ? "heritage-rule-draw w-36" : "w-20", align === "center" && "mx-auto")} />
    </div>
  );
}
