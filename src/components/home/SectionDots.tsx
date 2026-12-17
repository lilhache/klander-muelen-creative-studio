import { useEffect, useState } from "react";
import { useContent } from "@/hooks/useContent";


/** Fixed column of dots, one per home section, with the section in view marked as active. */
export function SectionDots() {
  const { homeContent } = useContent();
  const { sectionNav } = homeContent;
  const [active, setActive] = useState<string>(sectionNav.items[0]?.id ?? "");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    // The band runs from just under the header to the middle of the screen; the topmost section in it is active,
    // so a short section is still reached on a tall screen. Below the last section the last dot stays active.
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const first = sectionNav.items.find((item) => visible.has(item.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-100px 0px -55% 0px" },
    );
    for (const item of sectionNav.items) {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [sectionNav.items]);

  return (
    <nav className="home-dots" aria-label={sectionNav.label}>
      <ul className="home-dots__list">
        {sectionNav.items.map((item) => (
          <li key={item.id}>
            <a
              className="home-dots__link"
              href={`#${item.id}`}
              aria-label={item.label}
              aria-current={active === item.id ? "location" : undefined}
              onClick={(event) => {
                const section = document.getElementById(item.id);
                if (!section) return;
                event.preventDefault();
                const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                section.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
              }}
            >
              <span className="home-dots__label" aria-hidden="true">{item.label}</span>
              <span className="home-dots__dot" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
