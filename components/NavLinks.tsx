"use client";

import { useEffect, useState } from "react";
import { navSections } from "@/content/site";

// The header links. The section in the middle of the screen has its link lit.
export default function NavLinks() {
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      { rootMargin: "-50% 0px" },
    );
    document
      .querySelectorAll("section")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="hidden gap-6 md:flex">
      {navSections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          aria-current={current === section.id ? "location" : undefined}
          className={`transition-colors hover:text-ink ${current === section.id ? "text-ink" : "text-muted"}`}
        >
          {section.title}
        </a>
      ))}
    </nav>
  );
}
