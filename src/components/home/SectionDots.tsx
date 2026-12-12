import { useEffect, useState } from "react";

import { homeContent } from "@/data/home";

/** Fixed column of dots, one per home section; the section crossing the middle of the screen is the active one. */
export function SectionDots() {
  const { sectionNav } = homeContent;
  const [active, setActive] = useState<string>(sectionNav.items[0].id);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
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
